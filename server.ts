import 'dotenv/config';
import express, { type Request, type Response } from 'express';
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
  interactionScore?: number;
  captchaAnswer?: number;
  captchaExpected?: number;
}

const savedQuotes: Array<QuotePayload & { id: string; createdAt: string }> = [];
const TARGET_EMAIL = 'kanakadurgacaterings@gmail.com';
const ipRequestTimestamps = new Map<string, number>();

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    caterer: 'Kanaka Durga Caterers Guntur',
    targetEmail: TARGET_EMAIL,
    quotesCount: savedQuotes.length,
    botShield: 'active',
  });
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
  const staticAssetOptions = {
    maxAge: '7d',
    etag: true,
    lastModified: true,
    setHeaders: (res: Response, filePath: string) => {
      if (/\.(webp|jpg|jpeg|png|svg|woff2)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=2592000');
      }
    },
  };

  if (process.env.NODE_ENV === 'production') {
    app.use('/assets', express.static(path.resolve(__dirname, 'dist', 'assets'), staticAssetOptions));
    app.use(express.static(path.resolve(__dirname, 'dist'), { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    app.use('/assets', express.static(path.resolve(__dirname, 'public', 'assets'), staticAssetOptions));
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
