/** Single source of truth for this couple's invitation. */
export const wedding = {
  groom: {
    name: 'Madhushan',
    fullName: 'A.W. Madhushan Sameera Nandalal',
    parents: ['Bandula Nandalal', 'Chandraseeli'],
    photo: '/sky/groom-sample.webp',
  },
  bride: {
    name: 'Diluka',
    fullName: 'P.K. Diluka Dilrukshi',
    parents: ['Nimal Kumarasiri', 'Priyangani Senarath Kumari'],
    photo: '/sky/bride-sample.webp',
  },
  start: new Date('2027-01-18T09:00:00+05:30'),
  end: new Date('2027-01-18T16:30:00+05:30'),
  weekday: 'Monday',
  day: '18',
  month: 'January',
  year: '2027',
  dateLong: 'Monday, 18th January 2027',
  dateDots: '18 · 01 · 2027',
  time: '09:00 AM',
  venue: 'Cenderella Hotel',
  location: 'Parakaduwa, Kuruwita, Ratnapura',
  timeline: [
    { time: '09:00 AM', label: 'Guest Arrival' },
    { time: '09:57 AM', label: 'Poruwa Ceremony' },
    { time: '04:30 PM', label: 'Going Away' },
  ],
  /** Optional, e.g. 'January 5, 2027'. Hidden while empty. */
  rsvpBy: '',
  /** Optional, e.g. { name: 'Madhushan', phone: '0771234567' }. Hidden while empty. */
  contacts: [] as { name: string; phone: string }[],
};

export const coupleNames = `${wedding.groom.name} & ${wedding.bride.name}`;

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${wedding.venue}, ${wedding.location}`
)}`;

const calendarDate = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');

export const calendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: `${coupleNames} Wedding`,
  dates: `${calendarDate(wedding.start)}/${calendarDate(wedding.end)}`,
  details: 'We are excited to celebrate with you!',
  location: `${wedding.venue}, ${wedding.location}`,
})}`;

/**
 * Google Apps Script web app URL (ends with /exec) that saves RSVPs and wishes.
 * Deployed from google-apps-script/code.gs.
 */
export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycby2vheSR2bThcUFMZA3xq2EWXOv7TzDNNJ_NVQ8TvrbmifhcQRFVX9bGEiVWsR4ebpx/exec';
