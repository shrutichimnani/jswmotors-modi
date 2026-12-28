// The enquiry form's purposes and rules, shared by the form (components/LeadForm.tsx) and the server (lib/lead.ts).
import { SHOWROOMS } from './locations';
import { phoneNumber } from './phone';

export const PURPOSES = [
  { value: 'test-drive', label: 'Test Drive' },
  { value: 'pre-reservation', label: 'Pre-Reservation' },
  { value: 'contact', label: 'Contact Us' },
] as const;
export type Purpose = (typeof PURPOSES)[number]['value'];

export type LeadField = 'fullName' | 'mobileNumber' | 'email' | 'showroom' | 'testDriveDate' | 'message';

const COMMON: LeadField[] = ['fullName', 'mobileNumber', 'email'];
/** What each purpose asks for. */
export const FIELDS: Record<Purpose, LeadField[]> = {
  'test-drive': [...COMMON, 'showroom', 'testDriveDate'],
  'pre-reservation': COMMON,
  contact: [...COMMON, 'message'],
};

/** Sent with every lead to show where it came from (lib/origin.ts). Never required. */
export const ORIGIN_FIELDS = ['page', 'referrer', 'utmSource', 'utmMedium', 'utmCampaign', 'utmTerm', 'utmContent'] as const;
export type OriginField = (typeof ORIGIN_FIELDS)[number];

export const MESSAGE_MAX = 500;
/** Test drives start on this date; after it has passed, the earliest choice is simply tomorrow. */
const DRIVES_FROM = '2027-01-01';

/** Earliest test drive date (YYYY-MM-DD, India time): DRIVES_FROM or tomorrow, whichever is later. There is no latest date. */
export function firstDriveDate() {
  const tomorrow = new Date(Date.now() + 5.5 * 3600e3 + 864e5).toISOString().slice(0, 10);
  return tomorrow > DRIVES_FROM ? tomorrow : DRIVES_FROM;
}

export const RULES: Record<LeadField, (v: string) => boolean> = {
  fullName: v => v.trim().length > 1,
  mobileNumber: v => phoneNumber(v) !== '',
  // optional, but it must look like name@site.com when given
  email: v => !v.trim() || (/^[a-z0-9._%+'-]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(v.trim()) && !/\.\.|^\.|\.@/.test(v.trim())),
  showroom: v => SHOWROOMS.some(s => s.value === v),
  testDriveDate: v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && v >= firstDriveDate(),
  message: v => v.length <= MESSAGE_MAX,
};
