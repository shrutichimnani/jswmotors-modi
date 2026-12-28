// Phone numbers for the enquiry form: every country's calling code and how long its numbers can be.
// Shared by the form (components/PhoneField.tsx) and the server (lib/lead.ts). Data from Google's libphonenumber; flags are in public/assets/flags.

export type Country = { iso: string; code: string; lengths: number[]; prefix: string };

// "country code lengths domestic-prefix". Where countries share a code, the main one comes first.
const DATA = `US 1 10 1|AG 1 10 1|AI 1 10 1|AS 1 10 1|BB 1 10 1|BM 1 10 1|BS 1 10 1|CA 1 10 1|DM 1 10 1|DO 1 10 1|
GD 1 10 1|GU 1 10 1|JM 1 10 1|KN 1 10 1|KY 1 10 1|LC 1 10 1|MP 1 10 1|MS 1 10 1|PR 1 10 1|SX 1 10 1|
TC 1 10 1|TT 1 10 1|VC 1 10 1|VG 1 10 1|VI 1 10 1|RU 7 10 8|KZ 7 10 8|EG 20 8,9,10 0|ZA 27 5,6,7,8,9 0|GR 30 10|
NL 31 9,11 0|BE 32 8,9 0|FR 33 9 0|ES 34 9|HU 36 8,9 06|IT 39 6,7,8,9,10,11,12|VA 39 6,7,8,9,10,11|RO 40 6,9 0|CH 41 9 0|AT 43 4,5,6,7,8,9,10,11,12,13 0|
GB 44 9,10 0|GG 44 10 0|IM 44 10 0|JE 44 10 0|DK 45 8|SE 46 7,8,9 0|NO 47 8|SJ 47 8|PL 48 7,9|DE 49 5,6,7,8,9,10,11,12,13,14,15 0|
PE 51 8,9 0|MX 52 10|CU 53 6,7,8,10 0|AR 54 10,11 0|BR 55 10,11 0|CL 56 9|CO 57 8,10 0|VE 58 10 0|MY 60 8,9,10 0|AU 61 9 0|
CC 61 9 0|CX 61 9 0|ID 62 7,8,9,10,11,12 0|PH 63 6,8,9,10 0|NZ 64 8,9,10 0|SG 65 8|TH 66 8,9 0|JP 81 9,10 0|KR 82 5,6,8,9,10 0|VN 84 9,10 0|
CN 86 7,8,9,10,11 0|TR 90 10 0|IN 91 10 0|PK 92 9,10 0|AF 93 9 0|LK 94 9 0|MM 95 6,7,8,9,10 0|IR 98 6,7,10 0|SS 211 9 0|MA 212 9 0|
EH 212 9 0|DZ 213 8,9 0|TN 216 8|LY 218 9 0|GM 220 7,9|SN 221 9|MR 222 8|ML 223 8|GN 224 8,9|CI 225 10|
BF 226 8|NE 227 8|TG 228 8|BJ 229 10|MU 230 7,8|LR 231 7,8,9 0|SL 232 8 0|GH 233 9 0|NG 234 10 0|TD 235 8|
CF 236 8|CM 237 9|CV 238 7|ST 239 7|GQ 240 9|GA 241 7,8|CG 242 9|CD 243 7,8,9,10 0|AO 244 9|GW 245 9|
IO 246 7|AC 247 5|SC 248 7|SD 249 9 0|RW 250 8,9 0|ET 251 9 0|SO 252 6,7,8,9 0|DJ 253 8|KE 254 7,8,9 0|TZ 255 9 0|
UG 256 9 0|BI 257 8|MZ 258 8,9|ZM 260 9 0|MG 261 9 0|RE 262 9 0|YT 262 9 0|ZW 263 9 0|NA 264 8,9 0|MW 265 7,9 0|
LS 266 8|BW 267 7,8|SZ 268 8|KM 269 7|SH 290 4,5|TA 290 4|ER 291 7 0|AW 297 7|FO 298 6|GL 299 6|
GI 350 8|PT 351 9|LU 352 4,5,6,7,8,9,10,11|IE 353 7,8,9,10 0|IS 354 7,9|AL 355 8,9 0|MT 356 8|CY 357 8|FI 358 5,6,7,8,9,10 0|AX 358 6,7,8,9,10 0|
BG 359 6,7,8,9 0|LT 370 8 0|LV 371 8|EE 372 7,8|MD 373 8 0|AM 374 8 0|BY 375 9 8|AD 376 6,9|MC 377 8,9 0|SM 378 8,10|
UA 380 9 0|RS 381 7,8,9,10,11,12 0|ME 382 8 0|XK 383 8,9,10,11,12 0|HR 385 8,9 0|SI 386 8 0|BA 387 8,9 0|MK 389 8 0|CZ 420 9|SK 421 6,7,9 0|
LI 423 7,9 0|FK 500 5|BZ 501 7|GT 502 8|SV 503 8|HN 504 8|NI 505 8|CR 506 8|PA 507 7,8|PM 508 6,9 0|
HT 509 8|GP 590 9 0|BL 590 9 0|MF 590 9 0|BO 591 8 0|GY 592 7|EC 593 8,9 0|GF 594 9 0|PY 595 7,8,9 0|MQ 596 9 0|
SR 597 6,7|UY 598 8 0|CW 599 7,8|BQ 599 7|TL 670 7,8|NF 672 6|BN 673 7|NR 674 7|PG 675 7,8|TO 676 5,7|
SB 677 5,7|VU 678 5,7|FJ 679 7|PW 680 7|WF 681 6|CK 682 5|NU 683 4,7|WS 685 5,6,7,10|KI 686 5,8 0|NC 687 6|
TV 688 5,6,7|PF 689 8|TK 690 4,5,6,7|FM 691 7|MH 692 7 1|KP 850 8,10 0|HK 852 8|MO 853 8|KH 855 8,9 0|LA 856 8,9,10 0|
BD 880 6,7,8,9,10 0|TW 886 8,9 0|MV 960 7|LB 961 7,8 0|JO 962 8,9 0|SY 963 8,9 0|IQ 964 8,9,10 0|KW 965 8|SA 966 9 0|YE 967 7,8,9 0|
OM 968 8|PS 970 8,9 0|AE 971 8,9 0|IL 972 8,9,11,12 0|BH 973 8|QA 974 8|BT 975 7,8|MN 976 8,9,10 0|NP 977 8,10 0|TJ 992 9|
TM 993 8 8|AZ 994 9 0|GE 995 9 0|KG 996 9 0|UZ 998 9`;

export const COUNTRIES: Country[] = DATA.replace(/\n/g, '').split('|').map(row => {
  const [iso, code, lengths, prefix = ''] = row.split(' ');
  return { iso, code, lengths: lengths.split(',').map(Number), prefix };
});
export const country = (iso: string) => COUNTRIES.find(c => c.iso === iso)!;
export const HOME = country('IN');

/** The number without the extra 0 (or 8, or 1) people dial inside their own country, or a repeated country code. */
function national(digits: string, c: Country) {
  const fits = (n: string) => c.lengths.includes(n.length);
  if (c.prefix === '0' && digits.startsWith('0')) return digits.slice(1);
  if (fits(digits)) return digits;
  for (const extra of [c.code, c.prefix]) {
    if (extra && digits.startsWith(extra) && fits(digits.slice(extra.length))) return digits.slice(extra.length);
  }
  return digits;
}

/** Splits a number that starts with + or 00 into its country and the rest; null when there is no country code (yet). */
export function splitCode(v: string, current?: Country) {
  const start = /^\s*(\+|00)/.exec(v);
  if (!start) return null;
  const digits = v.slice(start[0].length).replace(/\D/g, '');
  const matches = COUNTRIES.filter(c => digits.startsWith(c.code));
  if (!matches.length) return null;
  const found = matches.find(c => c.iso === current?.iso) ?? matches[0];
  return { country: found, digits: digits.slice(found.code.length) };
}

/** The number as it is saved, or '' when it can't be right for its country: Indian numbers as 10 digits, others as +code and number.
    A number without a country code is taken as Indian. */
export function phoneNumber(v: string) {
  const split = splitCode(v);
  if (!split && /^\s*(\+|00)/.test(v)) return '';
  const { country: c, digits } = split ?? { country: HOME, digits: v.replace(/\D/g, '') };
  const n = national(digits, c);
  if (!COUNTRIES.some(o => o.code === c.code && o.lengths.includes(n.length))) return '';
  return c.code === HOME.code ? n : `+${c.code}${n}`;
}
