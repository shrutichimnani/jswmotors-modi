// Where a lead came from: the page the form was sent on, plus the campaign (UTM) tags or website that brought the visitor.
import type { OriginField } from './lead-fields';

const KEY = 'lead-origin';
type Arrival = Partial<Record<Exclude<OriginField, 'page'>, string>>;

function arrival(): Arrival {
  const q = new URLSearchParams(location.search);
  const tag = (k: string) => (q.get(k) ?? '').trim().slice(0, 150);
  let referrer = '';
  try {
    const { hostname } = new URL(document.referrer);
    if (hostname !== location.hostname) referrer = hostname;
  } catch { /* opened directly */ }
  return {
    referrer,
    utmSource: tag('utm_source'), utmMedium: tag('utm_medium'), utmCampaign: tag('utm_campaign'), utmTerm: tag('utm_term'), utmContent: tag('utm_content'),
  };
}

function stored(): Arrival | null {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? 'null'); } catch { return null; }
}

/** Runs on every page. Keeps how the visitor arrived until the tab is closed; a link with new campaign tags replaces it. */
export function rememberOrigin() {
  const now = arrival();
  const tagged = Object.entries(now).some(([k, v]) => k !== 'referrer' && v);
  if (!tagged && stored()) return;
  try { sessionStorage.setItem(KEY, JSON.stringify(now)); } catch { /* storage blocked: only the current page's address is used */ }
}

// The landing page's address is just "/", so it is recorded as "/combat" (which also opens it).
export const leadOrigin = () => ({ ...(stored() ?? arrival()), page: location.pathname === '/' ? '/combat' : location.pathname });
