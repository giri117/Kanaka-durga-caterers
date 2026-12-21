import {
  ALLOWED_CHANNELS,
  ALLOWED_SOURCES,
  ALLOWED_STATUSES,
  Enquiry,
  connectMongo,
  escapeRegExp,
  sanitizeQuoteId,
} from '../../server/mongo.mjs';
import {
  claimFirstRunOwnerPassword,
  extractBearerToken,
  getAdminAuthStatus,
  isRateLimited,
  verifyOwnerLoginPassword,
  verifyOwnerToken,
} from '../../server/auth.mjs';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function isAuthorized(request) {
  const token = extractBearerToken(request.headers.get('authorization'));
  return Boolean(token && verifyOwnerToken(token));
}

export default async (request) => {
  const url = new URL(request.url);
  const path = url.pathname
    .replace(/^\/\.netlify\/functions\/admin/, '')
    .replace(/^\/api\/admin/, '')
    .replace(/\/+$/, '');
  const method = request.method.toUpperCase();
  const clientIp =
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('x-forwarded-for') ||
    'unknown';

  try {
    if (path === '/status' && method === 'GET') {
      const status = await getAdminAuthStatus(request.headers.get('authorization'));
      return jsonResponse(status);
    }

    if (path === '/setup' && method === 'POST') {
      if (isRateLimited(`setup:${clientIp}`, 5, 60_000)) {
        return jsonResponse({ success: false, error: 'Too many attempts. Please wait a minute.' }, 429);
      }
      const body = await request.json().catch(() => ({}));
      const result = await claimFirstRunOwnerPassword(
        typeof body?.password === 'string' ? body.password : ''
      );
      if (!result.ok) {
        return jsonResponse({ success: false, error: result.error }, result.status);
      }
      return jsonResponse({ success: true, token: result.token }, result.status);
    }

    if (path === '/login' && method === 'POST') {
      if (isRateLimited(`login:${clientIp}`, 8, 60_000)) {
        return jsonResponse(
          { success: false, error: 'Too many sign-in attempts. Please wait a minute.' },
          429
        );
      }
      const body = await request.json().catch(() => ({}));
      const result = await verifyOwnerLoginPassword(
        typeof body?.password === 'string' ? body.password : ''
      );
      if (!result.ok) {
        return jsonResponse({ success: false, error: result.error }, result.status);
      }
      return jsonResponse({ success: true, token: result.token }, result.status);
    }

    // All enquiries routes require verified owner Bearer token
    if (!isAuthorized(request)) {
      return jsonResponse({ success: false, error: 'Unauthorized: Owner sign-in required.' }, 401);
    }

    const conn = await connectMongo();
    if (!conn) {
      return jsonResponse({ success: false, error: 'MongoDB is not configured yet.' }, 503);
    }

    if (path === '/enquiries' && method === 'GET') {
      const filter = {};
      const statusParam = (url.searchParams.get('status') || 'all').trim().toLowerCase();
      if (statusParam !== 'all' && ALLOWED_STATUSES.includes(statusParam)) {
        filter.orderStatus = statusParam;
      }

      const channelParam = (url.searchParams.get('channel') || 'all').trim().toLowerCase();
      if (channelParam !== 'all' && ALLOWED_CHANNELS.includes(channelParam)) {
        filter.channelsUsed = channelParam;
      }

      const sourceParam = (url.searchParams.get('source') || 'all').trim().toLowerCase();
      if (sourceParam !== 'all' && ALLOWED_SOURCES.includes(sourceParam)) {
        filter.source = sourceParam;
      }

      const searchParam = (url.searchParams.get('q') || '').trim().slice(0, 80);
      if (searchParam) {
        const rx = new RegExp(escapeRegExp(searchParam), 'i');
        filter.$or = [
          { quoteId: rx },
          { fullName: rx },
          { mobileNumber: rx },
          { email: rx },
          { location: rx },
          { occasion: rx },
          { selectedDishes: rx },
        ];
      }

      const [enquiries, totalAll, convertedCount, newCount] = await Promise.all([
        Enquiry.find(filter).sort({ createdAt: -1 }).limit(150).lean(),
        Enquiry.countDocuments({}),
        Enquiry.countDocuments({ isConverted: true }),
        Enquiry.countDocuments({ orderStatus: 'new' }),
      ]);

      return jsonResponse({
        success: true,
        stats: {
          total: totalAll,
          converted: convertedCount,
          pending: totalAll - convertedCount,
          newCount,
          conversionRate: totalAll > 0 ? Math.round((convertedCount / totalAll) * 100) : 0,
        },
        enquiries,
      });
    }

    const itemMatch = /^\/enquiries\/([^/]+)$/.exec(path);
    if (itemMatch) {
      const safeQuoteId = sanitizeQuoteId(decodeURIComponent(itemMatch[1]));
      if (!safeQuoteId) {
        return jsonResponse({ success: false, error: 'Invalid quote ID.' }, 400);
      }

      if (method === 'PATCH') {
        const body = await request.json().catch(() => ({}));
        const update = {};

        if (typeof body?.isConverted === 'boolean') {
          update.isConverted = body.isConverted;
          update.convertedAt = body.isConverted ? new Date() : null;
          if (body.isConverted && body?.orderStatus === undefined) {
            update.orderStatus = 'converted';
          } else if (!body.isConverted && body?.orderStatus === undefined) {
            update.orderStatus = 'contacted';
          }
        }

        if (typeof body?.orderStatus === 'string') {
          const nextStatus = body.orderStatus.trim().toLowerCase();
          if (!ALLOWED_STATUSES.includes(nextStatus)) {
            return jsonResponse({ success: false, error: 'Invalid order status.' }, 400);
          }
          update.orderStatus = nextStatus;
          update.isConverted = nextStatus === 'converted';
          update.convertedAt = nextStatus === 'converted' ? new Date() : null;
        }

        if (typeof body?.adminNotes === 'string') {
          update.adminNotes = body.adminNotes.trim().slice(0, 2000);
        }

        if (Object.keys(update).length === 0) {
          return jsonResponse({ success: false, error: 'No valid fields to update.' }, 400);
        }

        const updated = await Enquiry.findOneAndUpdate(
          { quoteId: safeQuoteId },
          { $set: update },
          { new: true, runValidators: true }
        ).lean();

        if (!updated) {
          return jsonResponse({ success: false, error: 'Enquiry not found.' }, 404);
        }

        return jsonResponse({ success: true, enquiry: updated });
      }

      if (method === 'DELETE') {
        const deleted = await Enquiry.findOneAndDelete({ quoteId: safeQuoteId }).lean();
        if (!deleted) {
          return jsonResponse({ success: false, error: 'Enquiry not found.' }, 404);
        }
        return jsonResponse({ success: true, quoteId: safeQuoteId });
      }
    }

    return jsonResponse({ success: false, error: 'Not found' }, 404);
  } catch (err) {
    console.error('[Netlify Admin Error]', err instanceof Error ? err.message : 'Error');
    return jsonResponse({ success: false, error: 'Internal server error' }, 500);
  }
};
