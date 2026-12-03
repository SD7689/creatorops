import { parse } from 'tldts';

// Browsers reject a cookie whose Domain is a public suffix. These suffixes are
// missing from the bundled list, so the normal result would be discarded.
const hostOnlySuffixes = ['hstgr.cloud'];

export function getCookieUrlFromDomain(domain: string) {
  const url = parse(domain);
  const hostname = url.hostname || '';
  if (
    hostOnlySuffixes.some(
      (suffix) => hostname === suffix || hostname.endsWith('.' + suffix)
    )
  ) {
    return '.' + hostname;
  }
  return url.domain ? '.' + url.domain : hostname;
}
