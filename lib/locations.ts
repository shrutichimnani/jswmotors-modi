export type Location = { tag: string; name: string; sub: string; address: string; maps: string };

export const MAPS = {
  thane: 'https://maps.app.goo.gl/xpUJgGy7Shi7xJ1s6',
  kalyan: 'https://maps.app.goo.gl/kxnPqBPn78H7dpFK9',
  workshop: 'https://maps.app.goo.gl/vYiTgundsQ7rPuFd9',
};

export const ADDRESS = {
  thane: 'Plot no. A11, B17, Lal Bahadur Shastri Marg, next to MIDC Colony, near Raheja Gardens, Thane, Maharashtra 400604',
  kalyan: 'Kalyan-Bhiwandi Road, near Ved Hospital, Jambhulwadi, Kon, Kongaon, Kalyan, Maharashtra 421311',
  workshop: 'Unit S, Kothari Compound, Manpada, Thane West, Thane, Maharashtra 400607',
};

/** Locations offered in the test drive form (also checked on the server). */
export const SHOWROOMS = [
  { value: 'Thane', label: 'Thane showroom' },
  { value: 'Kalyan', label: 'Kalyan showroom' },
  { value: 'Thane Workshop', label: 'Thane workshop' },
] as const;

export const PHONE = { href: 'tel:+917567006665', label: '+91 75670 06665' };
export const WHATSAPP = { href: 'https://wa.me/918976915954', label: '+91 89769 15954' };
