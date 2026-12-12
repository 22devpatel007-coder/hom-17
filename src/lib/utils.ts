import type {
  EnquiryFormErrors,
  EnquiryFormValues,
  MenuCategory,
  MenuItem,
  SiteData,
} from '../types';

export const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80';

export const DEFAULT_HEADER_BG_IMAGE =
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1800&q=85';

export const DEFAULT_LOGO_PATH = '/assets/aistudio/IMG_1254_a513ff99.PNG';
export const FALLBACK_DATA_URL = '/data/site.json';

/**
 * Resolves the active site data endpoint. Falls back to /data/site.json
 * when VITE_DATA_URL is empty or still contains the YOUR-SLUG placeholder.
 */
export function resolveDataEndpoint(configuredUrl: string | null | undefined): string {
  const trimmed = (configuredUrl ?? '').trim();
  if (!trimmed || trimmed.includes('YOUR-SLUG')) {
    return FALLBACK_DATA_URL;
  }
  const safe = safeUrl(trimmed);
  return safe === '#' ? FALLBACK_DATA_URL : safe;
}

/**
 * Allows only http: and https: URLs. Returns "#" for anything else
 * (including javascript:, data:, mailto:, malformed, or empty strings).
 */
export function safeUrl(url: string | null | undefined): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (!trimmed) return '#';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

/**
 * Resolves imageUrl from the TapSystem API:
 * - "/uploads/..." is prefixed with the origin of VITE_DATA_URL (when available).
 * - Full http(s) URLs are validated via safeUrl().
 * - Local bundled asset paths ("/assets/...") are preserved for dev fallback.
 * - Null, empty, or unsafe values return null ("no photo").
 */
export function resolveImageUrl(
  imageUrl: string | null | undefined,
  dataUrl?: string | null,
): string | null {
  if (!imageUrl) return null;
  const trimmed = imageUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/uploads/')) {
    const apiBase = dataUrl?.trim();
    if (apiBase) {
      try {
        const origin = new URL(apiBase).origin;
        return `${origin}${trimmed}`;
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  }

  if (trimmed.startsWith('/assets/')) {
    return trimmed;
  }

  const safe = safeUrl(trimmed);
  return safe === '#' ? null : safe;
}

/**
 * Parses a decimal string (e.g. "149.00") with parseFloat and formats in en-IN INR without decimals.
 */
export function formatInrPrice(
  price: string | number,
  currency: string = 'INR',
): string {
  const numeric = typeof price === 'number' ? price : parseFloat(price);
  if (!Number.isFinite(numeric)) {
    return '';
  }

  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      maximumFractionDigits: 0,
    }).format(Math.round(numeric));
  } catch {
    return `₹${Math.round(numeric)}`;
  }
}

/**
 * Extracts all items marked isPopular = true across categories in order, deduplicated by id.
 */
export function getPopularItems(categories: MenuCategory[]): MenuItem[] {
  const seen = new Set<string>();
  const popular: MenuItem[] = [];

  for (const category of categories) {
    for (const item of category.items) {
      if (item.isPopular && !seen.has(item.id)) {
        seen.add(item.id);
        popular.push(item);
      }
    }
  }

  return popular;
}

/**
 * Builds the Google Maps embed iframe URL from the café name and address.
 */
export function buildMapEmbedUrl(address: string, cafeName?: string): string {
  const query = [cafeName, address].filter(Boolean).join(' ').trim();
  if (!query) return '';
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

/**
 * Extracts clean digits from a WhatsApp number or wa.me URL and constructs a safe WhatsApp send URL.
 */
export function buildWhatsAppUrl(whatsapp: string | null | undefined, message: string): string {
  const raw = (whatsapp ?? '').trim();
  const encoded = encodeURIComponent(message.trim());

  if (!raw) {
    return encoded ? `https://wa.me/?text=${encoded}` : '#';
  }

  // If already a wa.me or api.whatsapp.com URL, extract any digits in the path
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    try {
      const parsed = new URL(raw);
      const pathDigits = parsed.pathname.replace(/\D/g, '');
      const phoneParam = parsed.searchParams.get('phone')?.replace(/\D/g, '') ?? '';
      const digits = pathDigits || phoneParam;
      if (digits) {
        return encoded
          ? `https://wa.me/${digits}?text=${encoded}`
          : `https://wa.me/${digits}`;
      }
      if (parsed.hostname.includes('wa.me') || parsed.hostname.includes('whatsapp.com')) {
        return encoded ? `https://wa.me/?text=${encoded}` : safeUrl(raw);
      }
    } catch {
      // fall through to digit extraction
    }
  }

  const digits = raw.replace(/\D/g, '');
  if (digits) {
    return encoded ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/${digits}`;
  }

  return encoded ? `https://wa.me/?text=${encoded}` : '#';
}

/**
 * Validates enquiry form fields and returns inline error messages.
 */
export function validateEnquiry(
  values: EnquiryFormValues,
  todayIso: string,
): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (values.date && todayIso && values.date < todayIso) {
    errors.date = 'Please pick today or a future date.';
  }

  if (values.guests.trim() !== '') {
    const guestsNum = Number(values.guests);
    if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 12) {
      errors.guests = 'Guest count must be between 1 and 12.';
    }
  }

  if (values.note.length > 300) {
    errors.note = 'Please keep your note under 300 characters.';
  }

  return errors;
}

/**
 * Formats a concise plain-text WhatsApp enquiry message from submitted form values.
 */
export function formatEnquiryMessage(
  values: EnquiryFormValues,
  cafeName: string,
): string {
  const lines: string[] = [`Hi ${cafeName || 'there'}, I have an enquiry:`];
  lines.push(`Name: ${values.name.trim()}`);
  if (values.date) lines.push(`Date: ${values.date}`);
  if (values.time) lines.push(`Time: ${values.time}`);
  if (values.guests) lines.push(`Guests: ${values.guests}`);
  if (values.note.trim()) lines.push(`Note: ${values.note.trim()}`);
  return lines.join('\n');
}

/**
 * Returns today's date in local YYYY-MM-DD format for <input type="date" min={...}>.
 */
export function getLocalTodayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Builds Schema.org Restaurant / LocalBusiness JSON-LD from fetched site data.
 */
export function buildRestaurantJsonLd(
  data: SiteData,
  resolvedHeroImage: string | null,
  pageUrl?: string,
): Record<string, unknown> {
  const { cafe, links } = data;
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'CafeOrCoffeeShop'],
    name: cafe.name,
    description: cafe.intro || cafe.tagline,
    servesCuisine: 'Fast Food, Cafe',
    priceRange: '₹1-200',
  };

  if (pageUrl) {
    jsonLd.url = pageUrl;
  }

  if (resolvedHeroImage) {
    jsonLd.image = resolvedHeroImage;
  }

  if (cafe.address) {
    jsonLd.address = {
      '@type': 'PostalAddress',
      streetAddress: cafe.address,
      addressCountry: 'IN',
    };
  }

  if (cafe.hours) {
    jsonLd.openingHours = cafe.hours;
  }

  if (cafe.phone) {
    jsonLd.telephone = cafe.phone;
  }

  if (cafe.rating > 0 && cafe.ratingCount > 0) {
    jsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: cafe.rating,
      ratingCount: cafe.ratingCount,
      bestRating: 5,
    };
  }

  const sameAs = [
    links?.instagram,
    links?.directions,
    ...(links?.platforms ?? []).map((p) => p.url),
  ]
    .map((u) => safeUrl(u))
    .filter((u) => u !== '#');

  if (sameAs.length > 0) {
    jsonLd.sameAs = sameAs;
  }

  return jsonLd;
}
