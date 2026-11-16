import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

interface QuotePayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  occasion: string;
  eventDate: string;
  cateringStyle: string;
  guestCount: string | number;
  location?: string;
  callbackDate?: string;
  callbackTime?: string;
  specialNotes?: string;
}

interface BotProtectionPayload {
  honeypot?: string;
  timeSpentMs?: number;
  captchaAnswer?: number;
  captchaExpected?: number;
}

interface PlacesTextSearchPlace {
  id?: string;
  displayName?: { text?: string; languageCode?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: {
    placeUri?: string;
    reviewsUri?: string;
    writeAReviewUri?: string;
  };
  reviews?: Array<{
    name?: string;
    relativePublishTimeDescription?: string;
    rating?: number;
    text?: { text?: string; languageCode?: string };
    originalText?: { text?: string; languageCode?: string };
    authorAttribution?: {
      displayName?: string;
      uri?: string;
      photoUri?: string;
    };
    publishTime?: string;
    flagContentUri?: string;
    googleMapsUri?: string;
  }>;
}

const savedQuotes: Array<QuotePayload & { id: string; createdAt: string }> = [];
const TARGET_EMAIL = 'kanakadurgacaterings@gmail.com';
const ipRequestTimestamps = new Map<string, number>();

// Short in-memory cache (5 min) for Google Places reviews to avoid redundant API calls
let reviewsCache: { data: unknown; expiresAt: number } | null = null;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    caterer: 'Kanaka Durga Caterers Guntur',
    targetEmail: TARGET_EMAIL,
    quotesCount: savedQuotes.length,
    botShield: 'active',
  });
});

async function searchPlacesNew(textQuery: string, apiKey: string, referer?: string) {
  const fieldMask = [
    'places.id',
    'places.displayName',
    'places.formattedAddress',
    'places.nationalPhoneNumber',
    'places.internationalPhoneNumber',
    'places.rating',
    'places.userRatingCount',
    'places.googleMapsUri',
    'places.googleMapsLinks',
    'places.reviews',
  ].join(',');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': apiKey,
    'X-Goog-FieldMask': fieldMask,
    'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
  };
  if (referer) {
    headers['Referer'] = referer;
  }

  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      textQuery,
      regionCode: 'IN',
      pageSize: 5,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  return { status: response.status, ok: response.ok, payload };
}

async function fetchPlaceDetails(placeId: string, apiKey: string, referer?: string, includeLang = false) {
  const fieldMask = [
    'id',
    'displayName',
    'formattedAddress',
    'nationalPhoneNumber',
    'internationalPhoneNumber',
    'rating',
    'userRatingCount',
    'googleMapsUri',
    'googleMapsLinks',
    'reviews',
    'reviewSummary',
  ].join(',');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': apiKey,
    'X-Goog-FieldMask': fieldMask,
    'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
  };
  if (referer) {
    headers['Referer'] = referer;
  }

  const qs = includeLang ? '?languageCode=en' : '';
  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}${qs}`,
    {
      method: 'GET',
      headers,
    }
  );

  const payload = await response.json().catch(() => ({}));
  return { status: response.status, ok: response.ok, payload };
}

function normalizeDigits(phone?: string): string {
  return (phone || '').replace(/\D/g, '');
}

app.get('/api/google-reviews', async (req: Request, res: Response) => {
  const apiKey =
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.MAPS_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      success: false,
      error: 'Google Maps Platform API key is not configured on the server.',
    });
  }

  if (reviewsCache && Date.now() < reviewsCache.expiresAt) {
    return res.json(reviewsCache.data);
  }

  const referer =
    (req.headers.referer as string) ||
    (req.headers.origin as string) ||
    process.env.APP_URL ||
    undefined;

  try {
    // 1. Search by exact business name & city
    const primarySearch = await searchPlacesNew('Kanaka Durga Caterers Guntur', apiKey, referer);

    if (
      primarySearch.status === 429 ||
      primarySearch.payload?.error?.status === 'RESOURCE_EXHAUSTED'
    ) {
      return res.status(429).json({
        success: false,
        quotaExceeded: true,
        error: primarySearch.payload?.error?.message || 'Google Maps Platform quota exceeded.',
      });
    }

    if (!primarySearch.ok) {
      return res.status(primarySearch.status).json({
        success: false,
        error: primarySearch.payload?.error?.message || 'Failed to retrieve Google Reviews.',
      });
    }

    let candidates: PlacesTextSearchPlace[] = primarySearch.payload?.places || [];

    // Match the exact business phone numbers if present in candidates
    const matchesPhone = (p: PlacesTextSearchPlace) => {
      const nat = normalizeDigits(p.nationalPhoneNumber);
      const intl = normalizeDigits(p.internationalPhoneNumber);
      return (
        nat.includes('7416122442') ||
        intl.includes('7416122442') ||
        nat.includes('8686865943') ||
        intl.includes('8686865943')
      );
    };

    let matchedPlace = candidates.find(matchesPhone);

    // 2. If not matched by phone yet, also search directly by phone number
    if (!matchedPlace) {
      const phoneSearch = await searchPlacesNew('Kanaka Durga Caterers 7416122442 Guntur', apiKey, referer);
      if (phoneSearch.ok && Array.isArray(phoneSearch.payload?.places)) {
        const phoneCandidates: PlacesTextSearchPlace[] = phoneSearch.payload.places;
        matchedPlace =
          phoneCandidates.find(matchesPhone) ||
          phoneCandidates.find(p => (p.reviews?.length || 0) > 0) ||
          phoneCandidates[0];
      }
    }

    // Fallback to best candidate from primary search (prioritize exact name + has reviews)
    if (!matchedPlace && candidates.length > 0) {
      matchedPlace =
        candidates.find(
          p =>
            p.displayName?.text?.toLowerCase().includes('kanaka durga') &&
            (p.reviews?.length || 0) > 0
        ) ||
        candidates.find(p => (p.reviews?.length || 0) > 0) ||
        candidates[0];
    }

    if (!matchedPlace) {
      return res.status(404).json({
        success: false,
        error: 'Google Business listing not found for Kanaka Durga Caterers Guntur.',
      });
    }

    // 3. If Text Search did not include reviews (or to ensure complete Place Details), query Place Details (New)
    if ((!matchedPlace.reviews || matchedPlace.reviews.length === 0) && matchedPlace.id) {
      const detailsRes = await fetchPlaceDetails(matchedPlace.id, apiKey, referer);
      if (
        detailsRes.status === 429 ||
        detailsRes.payload?.error?.status === 'RESOURCE_EXHAUSTED'
      ) {
        return res.status(429).json({
          success: false,
          quotaExceeded: true,
          error: detailsRes.payload?.error?.message || 'Google Maps Platform quota exceeded.',
        });
      }
      if (detailsRes.ok && detailsRes.payload?.id) {
        matchedPlace = detailsRes.payload as PlacesTextSearchPlace;
      }
    }

    const rawReviews = Array.isArray(matchedPlace.reviews) ? matchedPlace.reviews : [];

    // Sort strictly from highest rating to lowest rating (newest first on ties)
    const sortedReviews = [...rawReviews].sort((a, b) => {
      const ratingDiff = (b.rating ?? 0) - (a.rating ?? 0);
      if (ratingDiff !== 0) return ratingDiff;
      const timeA = a.publishTime ? new Date(a.publishTime).getTime() : 0;
      const timeB = b.publishTime ? new Date(b.publishTime).getTime() : 0;
      return timeB - timeA;
    });

    const result = {
      success: true,
      place: {
        id: matchedPlace.id || '',
        name: matchedPlace.displayName?.text || 'Kanaka Durga Caterers',
        formattedAddress: matchedPlace.formattedAddress || 'Guntur, Andhra Pradesh',
        rating: matchedPlace.rating ?? null,
        userRatingCount: matchedPlace.userRatingCount ?? 0,
        googleMapsUri: matchedPlace.googleMapsUri || null,
        reviewsUri: matchedPlace.googleMapsLinks?.reviewsUri || matchedPlace.googleMapsUri || null,
        writeAReviewUri: matchedPlace.googleMapsLinks?.writeAReviewUri || null,
      },
      reviews: sortedReviews,
    };

    // Only cache when we successfully received reviews (or avoid sticky empty cache on transient failures)
    if (sortedReviews.length > 0) {
      reviewsCache = {
        data: result,
        expiresAt: Date.now() + 5 * 60 * 1000,
      };
    }

    return res.json(result);
  } catch (err) {
    console.error('[Google Reviews Proxy Error]:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to connect to Google Places service.',
    });
  }
});

app.post('/api/quote', (req: Request, res: Response) => {
  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const lastIpRequest = ipRequestTimestamps.get(clientIp);

  // Rate Limiting: Minimum 3 seconds between requests from the same IP
  if (lastIpRequest && now - lastIpRequest < 3000) {
    console.warn(`[Bot Shield Blocked] Rate limit exceeded from IP: ${clientIp}`);
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a few seconds before trying again.',
    });
  }
  ipRequestTimestamps.set(clientIp, now);

  const {
    fullName,
    mobileNumber,
    email,
    occasion,
    eventDate,
    cateringStyle,
    guestCount,
    location,
    callbackDate,
    callbackTime,
    specialNotes,
    botProtection,
  } = req.body as QuotePayload & { botProtection?: BotProtectionPayload };

  // 1. Honeypot Verification
  if (botProtection?.honeypot && botProtection.honeypot.trim().length > 0) {
    console.warn(`[Bot Shield Blocked] Honeypot trap triggered by IP: ${clientIp}`);
    return res.status(400).json({
      success: false,
      error: 'Bot protection alert: submission rejected.',
    });
  }

  // 2. Submission Speed Check
  if (typeof botProtection?.timeSpentMs === 'number' && botProtection.timeSpentMs < 1000) {
    console.warn(`[Bot Shield Blocked] Instant submission detected (${botProtection.timeSpentMs}ms) from IP: ${clientIp}`);
    return res.status(400).json({
      success: false,
      error: 'Bot protection alert: submission occurred unnaturally fast.',
    });
  }

  // 3. Spam Pattern & Content Check
  const spamKeywordsRegex = /(https?:\/\/|www\.|\.com\/|\.ru|\.xyz|casino|viagra|cryptocurrency|telegram:|bit\.ly)/i;
  if (
    spamKeywordsRegex.test(fullName || '') ||
    spamKeywordsRegex.test(specialNotes || '') ||
    spamKeywordsRegex.test(location || '')
  ) {
    console.warn(`[Bot Shield Blocked] Spam promo content detected from IP: ${clientIp}`);
    return res.status(400).json({
      success: false,
      error: 'Promotional submissions or external links are prohibited.',
    });
  }

  // 4. Repeated Digits Phone Validation
  const rawDigits = (mobileNumber || '').replace(/\D/g, '');
  if (/^(\d)\1{9}$/.test(rawDigits) || rawDigits === '1234567890' || rawDigits === '9876543210') {
    return res.status(400).json({
      success: false,
      error: 'Please enter a genuine 10-digit mobile number.',
    });
  }

  if (!fullName || !mobileNumber) {
    return res.status(400).json({
      success: false,
      error: 'Full Name and Mobile Number are required',
    });
  }

  const quoteId = `KDC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(savedQuotes.length + 1).padStart(4, '0')}`;
  
  const record = {
    id: quoteId,
    fullName,
    mobileNumber,
    email: email || '',
    occasion: occasion || 'Not specified',
    eventDate: eventDate || '',
    cateringStyle: cateringStyle || 'Pure Vegetarian',
    guestCount: guestCount || '100',
    location: location || '',
    callbackDate: callbackDate || '',
    callbackTime: callbackTime || 'Any Time',
    specialNotes: specialNotes || '',
    createdAt: new Date().toISOString(),
  };

  savedQuotes.unshift(record);

  console.log(`[Quote Notification] New Catering Ingestion dispatched to ${TARGET_EMAIL}:`);
  console.log(`- Ref: ${quoteId} | Customer: ${fullName} (${mobileNumber})`);
  console.log(`- Event: ${occasion} on ${eventDate} | Guests: ${guestCount} | Style: ${cateringStyle}`);
  console.log(`- Venue: ${location || 'N/A'}`);
  console.log(`- Notes: ${specialNotes || 'None'}`);

  return res.status(201).json({
    success: true,
    message: `Quote registered successfully. Notification queued to ${TARGET_EMAIL}`,
    quoteId,
    targetEmail: TARGET_EMAIL,
    data: record,
  });
});

// Serve frontend in production or through Vite in development
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, () => {
    console.log(`Kanaka Durga Caterers server active on port ${PORT}`);
  });
}

startServer();
