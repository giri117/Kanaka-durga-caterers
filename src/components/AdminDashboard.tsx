import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Database,
  Globe,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  Utensils,
  XCircle,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

type OrderStatus = 'new' | 'contacted' | 'converted' | 'cancelled';
type ChannelType = 'form' | 'whatsapp' | 'email';
type SourceType = 'catering' | 'export';

interface AdminStatus {
  mongoConfigured: boolean;
  mongoConnected: boolean;
  envPasswordSet: boolean;
  setupRequired: boolean;
  authenticated: boolean;
}

interface EnquiryRecord {
  quoteId: string;
  source: SourceType;
  channelsUsed: ChannelType[];
  lastChannel: ChannelType;
  fullName: string;
  mobileNumber: string;
  email: string;
  occasion: string;
  eventDate: string;
  cateringStyle: string;
  guestCount: number;
  location: string;
  callbackDate: string;
  callbackTime: string;
  specialNotes: string;
  selectedDishes: string[];
  isConverted: boolean;
  orderStatus: OrderStatus;
  convertedAt: string | null;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

interface EnquiryStats {
  total: number;
  converted: number;
  pending: number;
  newCount: number;
  conversionRate: number;
}

const STATUS_META: Record<
  OrderStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
  },
  contacted: {
    label: 'Contacted',
    badgeClass: 'bg-sky-950/60 text-sky-300 border-sky-500/40',
  },
  converted: {
    label: 'Converted',
    badgeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-red-950/60 text-red-300 border-red-500/40',
  },
};

const CHANNEL_META: Record<ChannelType, { label: string; badgeClass: string }> = {
  form: {
    label: 'Form',
    badgeClass: 'bg-[#28221A] text-[#E5C158] border-[#D4AF37]/40',
  },
  whatsapp: {
    label: 'WhatsApp',
    badgeClass: 'bg-[#162C21] text-[#6EE7B7] border-[#2E7D52]/50',
  },
  email: {
    label: 'Email',
    badgeClass: 'bg-[#1A2230] text-[#93C5FD] border-[#3B82F6]/40',
  },
};

function safeDigits(phone: string): string {
  return (phone || '').replace(/\D/g, '').slice(-10);
}

function safeMailto(email: string, quoteId: string): string | null {
  const trimmed = (email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  const subject = encodeURIComponent(`Kanaka Durga Caterers - Quotation Ref ${quoteId}`);
  return `mailto:${trimmed}?subject=${subject}`;
}

function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const AdminDashboard: React.FC = () => {
  const [statusLoading, setStatusLoading] = useState(true);
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Strictly kept in React memory — never persisted to localStorage or sessionStorage
  const [authToken, setAuthToken] = useState<string | null>(null);

  // Auth form state
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard data state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stats, setStats] = useState<EnquiryStats>({
    total: 0,
    converted: 0,
    pending: 0,
    newCount: 0,
    conversionRate: 0,
  });
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | OrderStatus>('all');
  const [filterChannel, setFilterChannel] = useState<'all' | ChannelType>('all');
  const [filterSource, setFilterSource] = useState<'all' | SourceType>('all');

  // Row interactions
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [notesDraftById, setNotesDraftById] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const checkStatus = useCallback(async (tokenOverride?: string | null) => {
    setStatusLoading(true);
    setStatusError(null);
    try {
      const headers: Record<string, string> = {};
      const activeToken = tokenOverride !== undefined ? tokenOverride : authToken;
      if (activeToken) {
        headers.Authorization = `Bearer ${activeToken}`;
      }
      const res = await fetch('/api/admin/status', { headers });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (!res.ok || !isJson) {
        throw new Error('Could not reach the admin service.');
      }
      const data: AdminStatus = await res.json();
      setStatus(data);
      if (activeToken && !data.authenticated) {
        setAuthToken(null);
      }
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : 'Unable to connect to the server.'
      );
    } finally {
      setStatusLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    void checkStatus(null);
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchEnquiries = useCallback(
    async (token: string) => {
      setLoadingList(true);
      setListError(null);
      try {
        const params = new URLSearchParams();
        if (filterStatus !== 'all') params.set('status', filterStatus);
        if (filterChannel !== 'all') params.set('channel', filterChannel);
        if (filterSource !== 'all') params.set('source', filterSource);
        if (searchTerm.trim()) params.set('q', searchTerm.trim());

        const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const isJson = res.headers.get('content-type')?.includes('application/json');
        const data = isJson ? await res.json().catch(() => null) : null;

        if (res.status === 401) {
          setAuthToken(null);
          setStatus(prev => (prev ? { ...prev, authenticated: false } : prev));
          return;
        }
        if (!res.ok || !data?.success) {
          throw new Error(data?.error || 'Failed to load enquiries.');
        }

        const records: EnquiryRecord[] = Array.isArray(data.enquiries)
          ? data.enquiries
          : [];
        setEnquiries(records);
        if (data.stats) setStats(data.stats);
        setNotesDraftById(prev => {
          const next = { ...prev };
          for (const rec of records) {
            if (next[rec.quoteId] === undefined) {
              next[rec.quoteId] = rec.adminNotes || '';
            }
          }
          return next;
        });
      } catch (err) {
        setListError(
          err instanceof Error ? err.message : 'Unable to load enquiries.'
        );
      } finally {
        setLoadingList(false);
      }
    },
    [filterStatus, filterChannel, filterSource, searchTerm]
  );

  useEffect(() => {
    if (!authToken) return;
    const timer = window.setTimeout(() => {
      void fetchEnquiries(authToken);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [authToken, fetchEnquiries]);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Please choose a password with at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token) {
        setAuthError(data?.error || 'Could not complete owner setup.');
        return;
      }
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthToken(data.token);
      setStatus(prev =>
        prev ? { ...prev, setupRequired: false, authenticated: true } : prev
      );
    } catch {
      setAuthError('Network error while setting up owner password.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput) {
      setAuthError('Please enter your owner password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token) {
        setAuthError(data?.error || 'Invalid owner password.');
        return;
      }
      setPasswordInput('');
      setAuthToken(data.token);
      setStatus(prev => (prev ? { ...prev, authenticated: true } : prev));
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setAuthToken(null);
    setEnquiries([]);
    setExpandedId(null);
    setConfirmDeleteId(null);
    setStatus(prev => (prev ? { ...prev, authenticated: false } : prev));
  };

  const handleUpdateEnquiry = async (
    quoteId: string,
    patch: { isConverted?: boolean; orderStatus?: OrderStatus; adminNotes?: string }
  ) => {
    if (!authToken) return;
    setBusyId(quoteId);
    setListError(null);
    try {
      const res = await fetch(
        `/api/admin/enquiries/${encodeURIComponent(quoteId)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(patch),
        }
      );
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        handleSignOut();
        return;
      }
      if (!res.ok || !data?.enquiry) {
        throw new Error(data?.error || 'Failed to update enquiry.');
      }
      const updated: EnquiryRecord = data.enquiry;
      setEnquiries(prev =>
        prev.map(item => (item.quoteId === quoteId ? updated : item))
      );
      setNotesDraftById(prev => ({
        ...prev,
        [quoteId]: updated.adminNotes || '',
      }));
      setSavedNoticeId(quoteId);
      window.setTimeout(() => {
        setSavedNoticeId(curr => (curr === quoteId ? null : curr));
      }, 1800);
      // Refresh KPI counts
      void fetchEnquiries(authToken);
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : 'Unable to save changes.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteEnquiry = async (quoteId: string) => {
    if (!authToken) return;
    setBusyId(quoteId);
    setListError(null);
    try {
      const res = await fetch(
        `/api/admin/enquiries/${encodeURIComponent(quoteId)}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authToken}` },
        }
      );
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        handleSignOut();
        return;
      }
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to delete enquiry.');
      }
      setConfirmDeleteId(null);
      setExpandedId(curr => (curr === quoteId ? null : curr));
      setEnquiries(prev => prev.filter(item => item.quoteId !== quoteId));
      void fetchEnquiries(authToken);
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : 'Unable to delete enquiry.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const renderTopBar = () => (
    <header className="sticky top-0 z-30 bg-[#141210]/95 backdrop-blur-md border-b border-[#2B2419]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="/"
            className="font-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1915] hover:bg-[#241F17] text-[#E5C158] border border-[#332B1E] text-xs transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Site</span>
          </a>
          <div className="flex items-center gap-2 min-w-0">
            <Lock className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="font-serif text-sm sm:text-base font-semibold text-[#F7DF94] truncate">
              Owner Enquiries Portal
            </span>
          </div>
        </div>

        {authToken && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void fetchEnquiries(authToken)}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1915] hover:bg-[#262118] border border-[#332B1E] text-xs text-[#F7F1E5] cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#D4AF37] ${loadingList ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241717] hover:bg-[#311E1E] border border-red-500/35 text-xs text-red-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );

  // Loading state
  if (statusLoading) {
    return (
      <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
        {renderTopBar()}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="flex items-center gap-3 text-sm text-[#D4C8B6]">
            <RefreshCw className="w-4 h-4 animate-spin text-[#D4AF37]" />
            <span>Checking owner portal status...</span>
          </div>
        </main>
      </div>
    );
  }

  // Server unreachable
  if (statusError || !status) {
    return (
      <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
        {renderTopBar()}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#181613] border border-red-500/40 rounded-2xl p-6 text-center space-y-4">
            <XCircle className="w-10 h-10 text-red-400 mx-auto" />
            <h1 className="font-serif text-xl text-[#F7F1E5]">Portal Unavailable</h1>
            <p className="text-xs text-[#D4C8B6]">
              {statusError || 'Unable to verify server status.'}
            </p>
            <button
              type="button"
              onClick={() => void checkStatus(null)}
              className="px-4 py-2 rounded-lg bg-[#D4AF37] text-[#141210] text-xs font-bold cursor-pointer"
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  // MongoDB not configured yet
  if (!status.mongoConfigured) {
    return (
      <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
        {renderTopBar()}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#181613] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#241E14] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                <Database className="w-5 h-5 text-[#E5C158]" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-semibold text-[#F7F1E5]">
                  Connect Your MongoDB Database
                </h1>
                <p className="text-xs text-[#A89984]">
                  One-time setup to store enquiries privately
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#D4C8B6] leading-relaxed bg-[#141210] border border-[#2E271C] rounded-xl p-4">
              <p>
                Add these two environment variables in your server settings (AI Studio{' '}
                <strong className="text-[#E5C158]">Settings → Secrets</strong> and Netlify{' '}
                <strong className="text-[#E5C158]">Site configuration → Environment variables</strong>):
              </p>
              <div className="space-y-1.5 font-mono text-[11px] bg-[#0B0A09] p-3 rounded-lg border border-[#2E271C] text-[#F7DF94]">
                <div>MONGODB_URI=mongodb+srv://...</div>
                <div>ADMIN_PASSWORD=your-strong-private-password</div>
              </div>
              <p className="text-[#A89984]">
                Once saved, restart/redeploy the app. Every Form, WhatsApp, and Email quote submission will be stored securely in MongoDB and visible only here.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void checkStatus(null)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] text-[#141210] text-xs font-bold cursor-pointer"
            >
              Check Connection Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  // MongoDB configured but failed to connect
  if (!status.mongoConnected) {
    return (
      <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
        {renderTopBar()}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#181613] border border-red-500/40 rounded-2xl p-6 text-center space-y-4">
            <Database className="w-10 h-10 text-red-400 mx-auto" />
            <h1 className="font-serif text-xl text-[#F7F1E5]">
              Database Connection Issue
            </h1>
            <p className="text-xs text-[#D4C8B6] leading-relaxed">
              Your <span className="font-mono text-[#E5C158]">MONGODB_URI</span> is set, but the server could not connect. Verify the username, password, and MongoDB Atlas Network Access IP allowlist.
            </p>
            <button
              type="button"
              onClick={() => void checkStatus(null)}
              className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#141210] text-xs font-bold cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        </main>
      </div>
    );
  }

  // First-run owner password setup or Sign-in screen
  if (!authToken) {
    const isSetup = status.setupRequired;
    return (
      <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
        {renderTopBar()}
        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="max-w-md w-full bg-[#181613] border border-[#D4AF37]/45 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#241E14] border border-[#D4AF37]/50 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#E5C158]" />
              </div>
              <h1 className="font-serif text-2xl font-semibold text-[#F7F1E5]">
                {isSetup ? 'Create Owner Password' : 'Owner Sign In'}
              </h1>
              <p className="text-xs text-[#A89984]">
                {isSetup
                  ? 'One-time setup to lock customer enquiries exclusively to you.'
                  : 'Private access to customer enquiries, menu items, and order conversion status.'}
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
                {authError}
              </div>
            )}

            <form
              onSubmit={isSetup ? handleSetupSubmit : handleLoginSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-[#F7F1E5] mb-1.5">
                  {isSetup ? 'New Owner Password (min 8 chars)' : 'Owner Password'}
                </label>
                <input
                  type="password"
                  autoComplete={isSetup ? 'new-password' : 'current-password'}
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  placeholder="Enter private password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-sm text-[#F7F1E5] outline-none"
                />
              </div>

              {isSetup && (
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1.5">
                    Confirm Owner Password
                  </label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPasswordInput}
                    onChange={e => setConfirmPasswordInput(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-sm text-[#F7F1E5] outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {authSubmitting
                  ? 'Please wait...'
                  : isSetup
                  ? 'Lock & Open Dashboard'
                  : 'Sign In'}
              </button>
            </form>

            <p className="text-[11px] text-center text-[#8C7F6B]">
              Session stays strictly in memory and clears when you close or refresh this tab.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Authenticated Owner Dashboard
  return (
    <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
      {renderTopBar()}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-[#181613] border border-[#332B1E] rounded-2xl p-4 sm:p-5">
            <span className="text-[11px] uppercase tracking-wider text-[#A89984]">
              Total Enquiries
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7F1E5] mt-1 tabular-nums">
              {stats.total}
            </p>
          </div>

          <div className="bg-[#181613] border border-emerald-500/30 rounded-2xl p-4 sm:p-5">
            <span className="text-[11px] uppercase tracking-wider text-emerald-300/80">
              Converted Orders
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-emerald-300 mt-1 tabular-nums">
              {stats.converted}
            </p>
          </div>

          <div className="bg-[#181613] border border-amber-500/30 rounded-2xl p-4 sm:p-5">
            <span className="text-[11px] uppercase tracking-wider text-amber-300/80">
              Pending Follow-Up
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-amber-300 mt-1 tabular-nums">
              {stats.pending}
            </p>
          </div>

          <div className="bg-[#181613] border border-[#D4AF37]/35 rounded-2xl p-4 sm:p-5">
            <span className="text-[11px] uppercase tracking-wider text-[#E5C158]">
              Conversion Rate
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#E5C158] mt-1 tabular-nums">
              {stats.conversionRate}%
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="bg-[#181613] border border-[#332B1E] rounded-2xl p-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A89984] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search name, phone, ref ID, dish, or venue..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs sm:text-sm text-[#F7F1E5] outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as 'all' | OrderStatus)}
              aria-label="Filter by status"
              className="px-2.5 py-2 rounded-xl bg-[#141210] border border-[#3B3224] text-xs text-[#F7F1E5] outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={filterChannel}
              onChange={e => setFilterChannel(e.target.value as 'all' | ChannelType)}
              aria-label="Filter by channel"
              className="px-2.5 py-2 rounded-xl bg-[#141210] border border-[#3B3224] text-xs text-[#F7F1E5] outline-none cursor-pointer"
            >
              <option value="all">All Channels</option>
              <option value="form">Form</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </select>

            <select
              value={filterSource}
              onChange={e => setFilterSource(e.target.value as 'all' | SourceType)}
              aria-label="Filter by source"
              className="px-2.5 py-2 rounded-xl bg-[#141210] border border-[#3B3224] text-xs text-[#F7F1E5] outline-none cursor-pointer"
            >
              <option value="all">All Sources</option>
              <option value="catering">Catering</option>
              <option value="export">Export</option>
            </select>
          </div>
        </section>

        {listError && (
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
            {listError}
          </div>
        )}

        {/* Enquiries List */}
        {loadingList && enquiries.length === 0 ? (
          <div className="bg-[#181613] border border-[#332B1E] rounded-2xl p-10 text-center text-xs text-[#A89984]">
            Loading customer enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="bg-[#181613] border border-[#332B1E] rounded-2xl p-10 text-center space-y-2">
            <p className="font-serif text-lg text-[#F7F1E5]">No enquiries found</p>
            <p className="text-xs text-[#A89984]">
              New quote submissions via Form, WhatsApp, or Email will appear here automatically.
            </p>
          </div>
        ) : (
          <section className="space-y-3">
            {enquiries.map(item => {
              const isExpanded = expandedId === item.quoteId;
              const isBusy = busyId === item.quoteId;
              const digits = safeDigits(item.mobileNumber);
              const mailHref = safeMailto(item.email, item.quoteId);
              const notesVal =
                notesDraftById[item.quoteId] !== undefined
                  ? notesDraftById[item.quoteId]
                  : item.adminNotes || '';
              const statusMeta = STATUS_META[item.orderStatus] || STATUS_META.new;
              const channels = Array.isArray(item.channelsUsed)
                ? item.channelsUsed
                : [];

              return (
                <article
                  key={item.quoteId}
                  className={`bg-[#181613] rounded-2xl border transition-colors ${
                    item.isConverted
                      ? 'border-emerald-500/40'
                      : 'border-[#332B1E] hover:border-[#D4AF37]/40'
                  }`}
                >
                  {/* Summary Row */}
                  <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#E5C158]">
                          {item.quoteId}
                        </span>
                        <span
                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md border ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                        <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-md border border-[#3B3224] bg-[#141210] text-[#D4C8B6] inline-flex items-center gap-1">
                          {item.source === 'export' ? (
                            <Globe className="w-3 h-3 text-[#6EE7B7]" />
                          ) : (
                            <Utensils className="w-3 h-3 text-[#D4AF37]" />
                          )}
                          <span>{item.source === 'export' ? 'Export' : 'Catering'}</span>
                        </span>
                        {channels.map(ch => {
                          const meta = CHANNEL_META[ch];
                          if (!meta) return null;
                          return (
                            <span
                              key={ch}
                              className={`text-[10.5px] font-medium px-2 py-0.5 rounded-md border ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h2 className="font-serif text-lg font-semibold text-[#F7F1E5]">
                          {item.fullName || 'Guest'}
                        </h2>
                        {digits && (
                          <span className="text-xs font-mono text-[#D4C8B6] tabular-nums">
                            +91 {digits}
                          </span>
                        )}
                        <span className="text-xs text-[#A89984]">
                          {item.occasion}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#A89984]">
                        {item.eventDate && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                            {item.eventDate}
                          </span>
                        )}
                        {item.guestCount > 0 && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                            {item.source === 'export'
                              ? `${item.guestCount} item(s)`
                              : `${item.guestCount} guests`}
                          </span>
                        )}
                        {item.location && (
                          <span className="inline-flex items-center gap-1 truncate max-w-[240px]">
                            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                            <span className="truncate">{item.location}</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#A89984]" />
                          {formatDateTime(item.createdAt)}
                        </span>
                        {item.selectedDishes?.length > 0 && (
                          <span className="text-[#E5C158] font-semibold tabular-nums">
                            {item.selectedDishes.length} selected item(s)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quick Controls */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          void handleUpdateEnquiry(item.quoteId, {
                            isConverted: !item.isConverted,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer disabled:opacity-60 ${
                          item.isConverted
                            ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50 hover:bg-emerald-900/60'
                            : 'bg-[#141210] text-[#D4C8B6] border-[#3B3224] hover:border-[#D4AF37]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {item.isConverted ? 'Converted' : 'Mark Converted'}
                        </span>
                      </button>

                      <select
                        value={item.orderStatus}
                        disabled={isBusy}
                        onChange={e =>
                          void handleUpdateEnquiry(item.quoteId, {
                            orderStatus: e.target.value as OrderStatus,
                          })
                        }
                        aria-label={`Order status for ${item.quoteId}`}
                        className="px-2.5 py-1.5 rounded-lg bg-[#141210] border border-[#3B3224] text-xs text-[#F7F1E5] outline-none cursor-pointer"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="cancelled">Cancelled</option>
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.quoteId)
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#241F17] hover:bg-[#30291E] text-[#E5C158] text-xs font-semibold cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide' : 'Details'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-[#2B2419] p-4 sm:p-5 bg-[#141210]/70 rounded-b-2xl space-y-5">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Order Items */}
                        <div className="space-y-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                            <Utensils className="w-3.5 h-3.5" />
                            <span>
                              Requested Order Items ({item.selectedDishes?.length || 0})
                            </span>
                          </h3>
                          {!item.selectedDishes || item.selectedDishes.length === 0 ? (
                            <p className="text-xs text-[#A89984] bg-[#181613] border border-[#2B2419] rounded-xl p-3">
                              No specific dishes or packs were selected yet.
                            </p>
                          ) : (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
                              {item.selectedDishes.map((dish, idx) => (
                                <li
                                  key={`${item.quoteId}-dish-${idx}`}
                                  className="px-2.5 py-1.5 rounded-lg bg-[#181613] border border-[#2B2419] text-xs text-[#F7F1E5]"
                                >
                                  <span className="text-[#E5C158] font-bold mr-1.5 tabular-nums">
                                    {idx + 1}.
                                  </span>
                                  {dish}
                                </li>
                              ))}
                            </ul>
                          )}

                          {item.specialNotes && (
                            <div className="mt-3 p-3 rounded-xl bg-[#181613] border border-[#2B2419] space-y-1">
                              <span className="text-[10.5px] uppercase tracking-wider text-[#A89984]">
                                Customer Notes
                              </span>
                              <p className="text-xs text-[#F7F1E5] whitespace-pre-wrap break-words">
                                {item.specialNotes}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Metadata & Owner Notes */}
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2 text-xs bg-[#181613] border border-[#2B2419] rounded-xl p-3">
                            <div>
                              <span className="block text-[10.5px] text-[#A89984]">
                                Menu Style
                              </span>
                              <span className="text-[#F7F1E5]">
                                {item.cateringStyle || '—'}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[10.5px] text-[#A89984]">
                                Callback Slot
                              </span>
                              <span className="text-[#F7F1E5]">
                                {item.callbackDate || 'Any'}{' '}
                                {item.callbackTime ? `• ${item.callbackTime}` : ''}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[10.5px] text-[#A89984]">
                                Customer Email
                              </span>
                              <span className="text-[#F7F1E5] break-all">
                                {item.email || '—'}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[10.5px] text-[#A89984]">
                                Converted On
                              </span>
                              <span className="text-[#F7F1E5]">
                                {item.convertedAt
                                  ? formatDateTime(item.convertedAt)
                                  : 'Not yet converted'}
                              </span>
                            </div>
                          </div>

                          {/* Owner Private Notes */}
                          <div className="space-y-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                              Owner Follow-Up Notes
                            </label>
                            <textarea
                              rows={3}
                              value={notesVal}
                              onChange={e =>
                                setNotesDraftById(prev => ({
                                  ...prev,
                                  [item.quoteId]: e.target.value,
                                }))
                              }
                              placeholder="Add quoted amount, advance received, or follow-up reminder..."
                              className="w-full px-3 py-2 rounded-xl bg-[#181613] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none resize-none"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleUpdateEnquiry(item.quoteId, {
                                    adminNotes: notesVal,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold cursor-pointer disabled:opacity-60"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>
                                  {savedNoticeId === item.quoteId
                                    ? 'Saved!'
                                    : 'Save Notes'}
                                </span>
                              </button>

                              {/* Inline Delete Confirmation (no window.confirm) */}
                              {confirmDeleteId === item.quoteId ? (
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] text-red-300">
                                    Delete permanently?
                                  </span>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() =>
                                      void handleDeleteEnquiry(item.quoteId)
                                    }
                                    className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2.5 py-1 rounded-lg bg-[#24201A] text-[#D4C8B6] text-xs cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.quoteId)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-red-300 hover:bg-red-950/50 border border-transparent hover:border-red-500/30 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Contact Actions */}
                      <div className="pt-3 border-t border-[#2B2419] flex flex-wrap items-center gap-2">
                        {digits && (
                          <>
                            <a
                              href={`tel:+91${digits}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241E14] border border-[#D4AF37]/40 text-xs text-[#E5C158] hover:bg-[#2F271A]"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>Call +91 {digits}</span>
                            </a>
                            <a
                              href={`https://wa.me/91${digits}?text=${encodeURIComponent(
                                `Namaskaram ${item.fullName || ''}, thank you for contacting Kanaka Durga Caterers regarding your quote reference ${item.quoteId}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#162C21] border border-[#2E7D52]/50 text-xs text-[#6EE7B7] hover:bg-[#1D3B2C]"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                              <span>Reply on WhatsApp</span>
                            </a>
                          </>
                        )}
                        {mailHref && (
                          <a
                            href={mailHref}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A2230] border border-[#3B82F6]/40 text-xs text-[#93C5FD] hover:bg-[#232D40]"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email Customer</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
};
