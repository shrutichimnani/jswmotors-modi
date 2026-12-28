import type { PageName } from '@/components/PageMotion';

/** Menu order. The first entry is the landing page: the logo always goes there.
 *  Keep it in step with app/page.tsx, which is what the main web address shows. */
export const NAV: { page: PageName; href: string; label: string }[] = [
  { page: 'combat', href: '/', label: 'Combat' },
  { page: 'home', href: '/the-vision', label: 'The Vision' },
  { page: 'about', href: '/about-us', label: 'About Us' },
  { page: 'contact', href: '/contact-us', label: 'Contact Us' },
];
export const LANDING = NAV[0];

/** Props for a link that opens the test drive pop-up (components/TestDriveDialog.tsx).
 *  The data-test-drive value is the form source saved with the lead, so it shows which button was used. */
export const TEST_DRIVE = { href: '/#register', 'data-test-drive': 'nav-popup', 'aria-haspopup': 'dialog' } as const;
