import mongoose from 'mongoose';

const QUOTE_ID_REGEX = /^KDC-(?:EXP-)?\d{6}-\d{4}$/;
export const ALLOWED_CHANNELS = ['form', 'whatsapp', 'email'];
export const ALLOWED_SOURCES = ['catering', 'export'];
export const ALLOWED_STATUSES = ['new', 'contacted', 'converted', 'cancelled'];

const EnquirySchema = new mongoose.Schema(
  {
    quoteId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      maxlength: 32,
    },
    source: {
      type: String,
      enum: ALLOWED_SOURCES,
      default: 'catering',
      index: true,
    },
    channel: {
      type: String,
      enum: ALLOWED_CHANNELS,
      default: 'form',
    },
    channelsUsed: {
      type: [String],
      default: ['form'],
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    mobileNumber: {
      type: String,
      default: '',
      trim: true,
      maxlength: 20,
    },
    email: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    occasion: {
      type: String,
      default: 'Not specified',
      trim: true,
      maxlength: 140,
    },
    eventDate: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    cateringStyle: {
      type: String,
      default: 'Pure Vegetarian',
      trim: true,
      maxlength: 80,
    },
    guestCount: {
      type: String,
      default: '100',
      trim: true,
      maxlength: 20,
    },
    location: {
      type: String,
      default: '',
      trim: true,
      maxlength: 260,
    },
    callbackDate: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    callbackTime: {
      type: String,
      default: 'Immediate / Any Time',
      trim: true,
      maxlength: 80,
    },
    specialNotes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1500,
    },
    selectedDishes: {
      type: [String],
      default: [],
    },
    isConverted: {
      type: Boolean,
      default: false,
      index: true,
    },
    orderStatus: {
      type: String,
      enum: ALLOWED_STATUSES,
      default: 'new',
      index: true,
    },
    convertedAt: {
      type: Date,
      default: null,
    },
    adminNotes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2000,
    },
    emailDispatched: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: 'enquiries',
  }
);

const AdminConfigSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    passwordHash: { type: String, required: true },
    claimedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    collection: 'admin_config',
  }
);

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);

export const AdminConfig =
  mongoose.models.AdminConfig || mongoose.model('AdminConfig', AdminConfigSchema);

export function isMongoConfigured() {
  const uri = process.env.MONGODB_URI?.trim();
  return Boolean(uri && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://')));
}

export async function connectMongo() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://'))) {
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!globalThis.__kdcMongoPromise) {
    globalThis.__kdcMongoPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 6000,
        maxPoolSize: 5,
      })
      .then((m) => m.connection)
      .catch((err) => {
        globalThis.__kdcMongoPromise = null;
        throw err;
      });
  }

  return globalThis.__kdcMongoPromise;
}

export function sanitizeQuoteId(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return QUOTE_ID_REGEX.test(trimmed) ? trimmed : null;
}

export function sanitizeString(value, maxLen = 200, fallback = '') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

export function sanitizeChannel(value) {
  if (typeof value !== 'string') return 'form';
  const lower = value.trim().toLowerCase();
  return ALLOWED_CHANNELS.includes(lower) ? lower : 'form';
}

export function sanitizeSource(value, quoteId = '') {
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    if (ALLOWED_SOURCES.includes(lower)) return lower;
  }
  return quoteId.startsWith('KDC-EXP-') ? 'export' : 'catering';
}

export function sanitizeDishes(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item.length <= 200)
    .slice(0, 500);
}

export function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function upsertEnquiryInDb(record) {
  const conn = await connectMongo();
  if (!conn) {
    return { saved: false, reason: 'not_configured', doc: null };
  }

  const safeQuoteId = sanitizeQuoteId(record.quoteId || record.id);
  if (!safeQuoteId) {
    return { saved: false, reason: 'invalid_quote_id', doc: null };
  }

  const channel = sanitizeChannel(record.channel);
  const source = sanitizeSource(record.source, safeQuoteId);
  const dishes = sanitizeDishes(record.selectedDishes);

  const setFields = {
    source,
    channel,
    fullName: sanitizeString(record.fullName, 120, 'Website Guest'),
    mobileNumber: sanitizeString(record.mobileNumber, 20, ''),
    email: sanitizeString(record.email, 160, ''),
    occasion: sanitizeString(record.occasion, 140, 'Not specified'),
    eventDate: sanitizeString(record.eventDate, 30, ''),
    cateringStyle: sanitizeString(record.cateringStyle, 80, 'Pure Vegetarian'),
    guestCount: sanitizeString(String(record.guestCount ?? '100'), 20, '100'),
    location: sanitizeString(record.location, 260, ''),
    callbackDate: sanitizeString(record.callbackDate, 30, ''),
    callbackTime: sanitizeString(record.callbackTime, 80, 'Immediate / Any Time'),
    specialNotes: sanitizeString(record.specialNotes, 1500, ''),
    selectedDishes: dishes,
  };

  if (record.emailDispatched === true) {
    setFields.emailDispatched = true;
  }

  const doc = await Enquiry.findOneAndUpdate(
    { quoteId: safeQuoteId },
    {
      $set: setFields,
      $addToSet: { channelsUsed: channel },
      $setOnInsert: {
        quoteId: safeQuoteId,
        isConverted: false,
        orderStatus: 'new',
        convertedAt: null,
        adminNotes: '',
      },
    },
    { upsert: true, new: true, runValidators: true }
  ).lean();

  return { saved: true, reason: 'ok', doc };
}
