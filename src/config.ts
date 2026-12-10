/**
 * Site-wide settings. Replace the placeholder contact details before launch.
 * The inquiry webhook (Make) is read from the PUBLIC_INQUIRY_WEBHOOK env variable.
 */
export const site = {
  name: 'Patina Homeware',
  tagline: 'Pre-owned furniture & interiors',
  description:
    'Quality pre-owned furniture and interior pieces, carefully selected, cleaned and restored where needed.',
  phone: '(555) 555-0100',
  phoneRaw: '+15555550100',
  email: 'hello@patinahomeware.com',
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@patinahomeware',
  location: 'Showroom details coming soon',
  hours: 'By appointment',
  inquiryWebhook: import.meta.env.PUBLIC_INQUIRY_WEBHOOK ?? '',
} as const;

/** Anchor links shared by the header and the footer. */
export const navLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'Quality', href: '#quality' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
