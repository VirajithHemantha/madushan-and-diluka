/**
 * Guest prefixes. `slug` is what appears in the URL: plain letters only, because
 * WhatsApp drops a trailing "." from links, which would break e.g. "?prefix=Mr."
 */
export const PREFIXES = [
  { label: 'Mr.', slug: 'mr' },
  { label: 'Mrs.', slug: 'mrs' },
  { label: 'Miss', slug: 'miss' },
  { label: 'Mr. & Mrs.', slug: 'mr-mrs' },
  { label: 'Family', slug: 'family' },
  { label: 'Dear', slug: '' },
] as const;

export type Prefix = (typeof PREFIXES)[number]['label'];

const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ');

export function getDisplayName(prefix: Prefix, guestName: string): string {
  const name = cleanName(guestName);
  if (!name) return '';
  if (prefix === 'Dear') return name; // the greeting already says "Dear"
  if (prefix === 'Family') return `${name} and Family`;
  return `${prefix} ${name}`;
}

// encodeURIComponent leaves . ! ' ( ) * ~ alone; chat apps can cut a link at those.
const encodeName = (name: string) =>
  encodeURIComponent(name).replace(/[.!'()*~]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

export function buildGuestLink(baseUrl: string, prefix: Prefix, guestName: string): string {
  const slug = PREFIXES.find((p) => p.label === prefix)?.slug;
  return `${baseUrl}/${encodeName(cleanName(guestName))}${slug ? `?prefix=${slug}` : ''}`;
}

/** Display name for the guest a personalised URL was made for, or '' for the plain site. */
export function getGuestFromUrl({ pathname, search }: { pathname: string; search: string }): string {
  let name = pathname.replace(/^\/|\/$/g, '');
  try {
    name = decodeURIComponent(name);
  } catch {
    // malformed escape in a hand-typed link: show it as typed
  }
  const slug = new URLSearchParams(search).get('prefix') ?? '';
  return getDisplayName(PREFIXES.find((p) => p.slug === slug)?.label ?? 'Dear', name);
}
