// Shared between /demo-day, /sponsorship and /sponsorship/demo-day
export const EMAIL = 'itconnectsocialnetworks@gmail.com';
// Email is the main contact, Telegram DM is the backup
export const TELEGRAM_URL = 'https://t.me/Degster_oz';
export const CHANNEL_URL = 'https://t.me/itconnectbelgrade';

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const PHOTO_URL = 'https://res.cloudinary.com/dtecpsig5/image/upload/c_scale,w_1261/';
// Meetup photos from eventsSection/data.ts
export const PHOTOS = [
  'v1767185084/it-connect/KLO_2885_ldecef.jpg',
  'v1767185018/it-connect/921A4340_resized_fy0ro3.jpg',
  'v1748280462/it-connect-events/IMAGE_2025-05-26_19_27_39_etx6zc.jpg',
  'v1767185084/it-connect/KLO_2957_syggtz.jpg',
];

// Same numbers as ImpactSection on the home page
export const stats = [
  { value: '7000+', label: 'community members' },
  { value: '60', label: 'events per year' },
  { value: '15', label: 'meetups per year' },
  { value: '20', label: 'lunches per year' },
];

export const facts = [
  { label: 'When', value: 'Late March 2027', note: 'Exact date TBA' },
  { label: 'Where', value: 'Belgrade', note: 'Venue TBA' },
  { label: 'Entry', value: 'Free', note: 'For makers and guests' },
  { label: 'Language', value: 'English', note: 'On stage and at the tables' },
];
