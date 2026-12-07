/**
 * @akarasa/types — Shared TypeScript types for all packages.
 */

// ---------------------------------------------------------------------------
// TEMPLATE
// ---------------------------------------------------------------------------

export type TemplateSeries = 'elegant' | 'royal';
export type Religion = 'islam' | 'christian' | 'chinese' | 'secular';
export type Badge = 'best-seller' | 'new' | 'none';
export type CoverType = 'stage-parallax' | 'photo' | 'video' | 'slideshow';

export interface TemplateMood {
  mood: [string, string, string];
}

export interface TemplatePalette {
  main: string;
  accent: string;
  background: string;
  text: string;
  muted?: string;
  dresscode?: string[];
}

export interface TemplateTypography {
  display: string;
  body: string;
  script?: string;
  arabic?: string;
}

export interface TemplateVerse {
  type: 'quran' | 'bible' | 'literary' | 'custom';
  text: string;
  source: string;
  arabic?: string;
}

export interface TemplateCoverAsset {
  bg?: string;
  decor?: string[];
  couple?: string;
}

export interface TemplateCover {
  type: CoverType;
  assets: TemplateCoverAsset;
  lottie?: Array<{
    src: string;
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-center' | 'center';
    height?: string;
    size?: number;
  }>;
  videoUrl?: string;
  slideshowImages?: string[];
}

export type SectionKey =
  | 'cover'
  | 'quotes'
  | 'couple'
  | 'event'
  | 'dresscode'
  | 'verse'
  | 'guest'
  | 'countdown'
  | 'rsvp'
  | 'loveStory'
  | 'gallery'
  | 'gift'
  | 'closing'
  | 'rundown' // Royal only
  | 'weddingFrame' // Royal only
  | 'liveStream';

export interface TemplateConfig {
  slug: string;
  name: string;
  series: TemplateSeries;
  badge?: Badge;
  mood: [string, string, string];
  religion: Religion;

  cover: TemplateCover;
  palette: TemplatePalette;
  typography: TemplateTypography;
  verse: TemplateVerse;

  sections: SectionKey[];
  tierAvailable: TierCode[];

  stageScenes?: StageScene[]; // For stage-parallax cover type
  credits?: {
    photographer?: string;
    font?: Record<string, string>;
  };
}

// ---------------------------------------------------------------------------
// STAGE PARALLAX ENGINE
// ---------------------------------------------------------------------------

export interface Keyframe {
  progress: number; // 0 to N (N = number of scenes)
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}

export interface AnimatedElement {
  id: string;
  speed?: number; // parallax speed multiplier, default 1
  smoothingFactor?: number; // default 0.015
  keyframes: Keyframe[];
}

export interface StageScene {
  id: string;
  label: string; // 'cover', 'quotes', etc.
  marker?: boolean; // render <span class="marker">
  elements: AnimatedElement[];
}

// ---------------------------------------------------------------------------
// INVITATION DATA (runtime, hydrated from DB)
// ---------------------------------------------------------------------------

export interface BrideData {
  name: string;
  fullName?: string;
  fatherName?: string;
  motherName?: string;
  igHandle?: string;
  photo?: string;
  order?: number;
}

export interface GroomData {
  name: string;
  fullName?: string;
  fatherName?: string;
  motherName?: string;
  igHandle?: string;
  photo?: string;
  order?: number;
}

export interface CoupleData {
  bride: BrideData;
  groom: GroomData;
}

export interface QuoteData {
  text: string;
  author: string;
}

export interface EventSession {
  id: string;
  label: string; // 'Akad', 'Holy Matrimony', 'Reception', 'Tea Pai'
  date: string; // ISO date
  startTime: string; // '08:00'
  endTime: string; // '10:00'
  timezone?: string; // default 'WIB'
  venue: {
    name: string;
    address: string;
    mapsUrl?: string;
  };
}

export interface EventData {
  sessions: EventSession[];
  liveStreamUrl?: string;
  liveStreamLabel?: string;
}

export interface DresscodeData {
  swatches: Array<{ name: string; hex: string }>;
  note?: string;
}

export interface GuestData {
  greeting: string;
  name: string; // personalized from URL ?to=
  openInvitationLabel: string;
  isPersonalized: boolean;
}

export interface CountdownData {
  targetDate: string; // ISO
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  saveToDateLabel?: string;
  calendarUrl?: string;
}

export interface RSVPField {
  key: string;
  type: 'text' | 'textarea' | 'select' | 'radio' | 'number' | 'email' | 'phone' | 'checkbox';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  defaultValue?: string | number | boolean;
}

export interface RSVPData {
  fields: RSVPField[];
  submitLabel: string;
  attendanceOptions: Array<{ value: 'ATTENDING' | 'NOT_ATTENDING' | 'MAYBE'; label: string }>;
  wishesEnabled: boolean;
  wishesDisplayLimit: number;
}

export interface LoveStoryChapter {
  id: string;
  title: string;
  date?: string;
  body: string;
  image?: string;
}

export interface LoveStoryData {
  chapters: LoveStoryChapter[];
  closingQuote?: QuoteData;
}

export interface GalleryImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface GalleryData {
  images: GalleryImage[];
  layout?: 'justified' | 'grid' | 'masonry' | 'carousel';
  lightbox?: boolean;
}

export interface GiftBankAccount {
  id: string;
  type: 'bank-transfer';
  bankName: string;
  bankLogo?: string;
  accountNumber: string;
  accountName: string;
  copyLabel?: string;
  copiedLabel?: string;
}

export interface GiftPhysical {
  id: string;
  type: 'physical';
  recipientName: string;
  phoneNumber?: string;
  address: string;
  city?: string;
  postalCode?: string;
}

export interface GiftEWallet {
  id: string;
  type: 'ewallet';
  walletType: 'GoPay' | 'OVO' | 'DANA' | 'ShopeePay' | 'LinkAja';
  number: string;
  qrCode?: string;
}

export interface GiftRegistry {
  id: string;
  type: 'registry';
  label: string;
  url: string;
}

export type GiftItem = GiftBankAccount | GiftPhysical | GiftEWallet | GiftRegistry;

export interface GiftData {
  items: GiftItem[];
  sendGiftLabel?: string;
  copyRekeningLabel?: string;
  note?: string;
}

export interface ClosingData {
  message: string;
  coupleSignature: string; // "Putri & Budi"
  footerNote?: string;
}

export interface InvitationData {
  id: string;
  slug: string;
  templateSlug: string;
  tier: TierCode;

  cover: {
    title: string; // "The Wedding of"
    coupleName: string; // "Putri & Budi"
    dateLabel?: string; // "Sabtu, 1 Februari 2025"
    backgroundUrl?: string;
    videoUrl?: string;
  };
  quotes: QuoteData;
  couple: CoupleData;
  event: EventData;
  dresscode: DresscodeData;
  verse: TemplateVerse;
  guest: GuestData;
  countdown: CountdownData;
  rsvp: RSVPData;
  loveStory: LoveStoryData;
  gallery: GalleryData;
  gift: GiftData;
  closing: ClosingData;

  music: {
    youtubeUrl?: string;
    mp3Url?: string;
    autoplayOnCoverOpen: boolean;
  };

  events: {
    onCoverOpen?: () => void;
  };
}

// ---------------------------------------------------------------------------
// TIER & PRICING
// ---------------------------------------------------------------------------

export type TierCode = 'essential' | 'premium' | 'royal';

export interface Tier {
  code: TierCode;
  name: string;
  description: string;
  price: number; // IDR
  activePrice?: number;
  features: string[];
  maxGuests: number;
  maxEvents: number;
  maxSections: number;
  customDomain: boolean;
  qrCheckIn: boolean;
  rsvpFields: string[];
  sortOrder: number;
  isActive: boolean;
}

export interface AddOn {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  tierCode?: TierCode;
  isPublished: boolean;
  sortOrder: number;
}

// ---------------------------------------------------------------------------
// API RESPONSE TYPES
// ---------------------------------------------------------------------------

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ---------------------------------------------------------------------------
// RSVP submission (from invitation view)
// ---------------------------------------------------------------------------

export interface RSVPSubmission {
  invitationId: string;
  guestName: string;
  message: string;
  attendance: 'ATTENDING' | 'NOT_ATTENDING' | 'MAYBE';
  paxCount: number;
  email?: string;
  phone?: string;
  accommodation?: boolean;
  allergies?: string;
  sessionLabel?: string;
  guestToken?: string; // for personalized RSVP
}
