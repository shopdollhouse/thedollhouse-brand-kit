/**
 * BUSINESS TYPES
 * The quiz offers many business types. Older parts of the app only know the
 * four original ones, so every type maps to one of those ("base vibe") and
 * also has a "kind" used for the more specific advice.
 */

export const BASE_HANDMADE = 'Handmade / Physical';
export const BASE_DIGITAL = 'Digital products';
export const BASE_SERVICE = 'Service / Events';
export const BASE_CURATED = 'Curated / Resale';

export const VIBE_OPTIONS = [
  'Handmade / Physical',
  'Templates & printables',
  'Courses, coaching & memberships',
  'Ebooks & guides',
  'AI-made products',
  'Dropshipping / Print on demand',
  'AI services / AI agency',
  'Affiliate / UGC / Creator',
  'Service / Events',
  'Curated / Resale',
];

export type VibeKind =
  | 'handmade'
  | 'templates'
  | 'courses'
  | 'ebooks'
  | 'aiproduct'
  | 'dropship'
  | 'aiservice'
  | 'creator'
  | 'service'
  | 'curated';

/** Works for the exact labels above, old saved answers, and typed "other" answers. */
export function vibeKind(vibe: string): VibeKind {
  const t = (vibe || '').toLowerCase();
  if (!t) return 'handmade';
  if (/(dropship|drop ship|print on demand|print-on-demand|\bpod\b|shopify store|tiktok shop)/.test(t)) return 'dropship';
  if (/(ai services|ai agency|ai automation|automation agency|ai receptionist|ai chatbot|ai consult)/.test(t)) return 'aiservice';
  if (/(ai-made|ai made|ai art|ai generated|ai-generated|ai product|prompt pack|prompts)/.test(t)) return 'aiproduct';
  if (/(affiliate|ugc|creator|influencer|brand deal|content creat)/.test(t)) return 'creator';
  if (/(course|coaching|membership|community|masterclass|workshop online|online class)/.test(t)) return 'courses';
  if (/(ebook|e-book|guide|\bbooks?\b|report|checklist)/.test(t)) return 'ebooks';
  if (/(template|printable|planner|canva|notion|spreadsheet|preset|digital)/.test(t)) return 'templates';
  if (/(curated|resale|vintage|thrift|secondhand|boutique|reseller|flip)/.test(t)) return 'curated';
  if (/(service|event|coach|consult|booking|appointment|session|class|rental|party|face paint|makeup|hair|photo|design|done for you|freelanc|agency|clean)/.test(t)) return 'service';
  return 'handmade';
}

/** Maps any business type onto the four original ones the older copy understands. */
export function baseVibe(vibe: string): string {
  switch (vibeKind(vibe)) {
    case 'templates':
    case 'courses':
    case 'ebooks':
    case 'aiproduct':
      return BASE_DIGITAL;
    case 'aiservice':
    case 'creator':
    case 'service':
      return BASE_SERVICE;
    case 'dropship':
    case 'curated':
      return BASE_CURATED;
    default:
      return BASE_HANDMADE;
  }
}
