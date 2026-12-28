export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Intelligence', href: '/intelligence/' },
  { label: 'Products', href: '/products/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const tagline = 'Life runs better by design.';

// The forms post to this site's own endpoints (src/pages/api/), which save to
// the database. Signups and messages are read in /admin.
export const SUBSCRIBE_ENDPOINT = '/api/subscribe';
export const CONTACT_ENDPOINT = '/api/contact';
