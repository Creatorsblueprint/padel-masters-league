// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  To update the site, edit this file only.
//  Source: the client's Official Programme PDF (docs/CLIENT-BRIEF.md).
//  Photos: licensed STAND-INS from Unsplash and Pexels (docs/photos/CREDITS.md)
//  until the client sends their own. Swap the files in /public/img and the `alt`.
// ─────────────────────────────────────────────────────────────

// (later sections add their photos at the next checkpoints)

export const site = {
  name: 'Dubai Padel Masters League',
  city: 'Dubai',
  shortName: 'Padel Masters League',
  title: 'Dubai Padel Masters League: an eight-team padel league in Dubai',
  description:
    'Eight teams, 28 fixtures and four days of padel in Dubai. A full round-robin, the top four to the semi-finals and one title.',

  // ⚠ TO CONFIRM: the league's contact address. Filler until the team confirms it.
  // Every email link on the site (nav, join, contact, footer) is built from this one line.
  email: 'info@padelmastersleague.ae',
  // The site's domain (also set as `site` in astro.config.mjs).
  domain: 'padelmastersleague.ae',

  // The contact button (contact section, footer).
  mainAction: 'Email the league',
  // The join button (nav, hero and the Join section). Opens a pre-filled email: see `joinEmail` below.
  joinAction: 'Join the league',

  hero: {
    lead: 'An eight-team padel league in Dubai: 28 fixtures over four days, and the top four play for the title.',
    secondary: { label: 'See the schedule', href: '#path' },
    // full-bleed photo: landscape on wide screens, a tighter portrait crop on phones
    image: {
      src: '/img/hero-1600.webp',
      srcset: '/img/hero-960.webp 960w, /img/hero-1600.webp 1600w, /img/hero-2400.webp 2400w',
      phone: '/img/hero-phone-900.webp 900w',
      alt: 'Two padel players shake hands across the net on a blue court',
    },
    inset: {
      src: '/img/inset-ball-640.webp',
      srcset: '/img/inset-ball-320.webp 320w, /img/inset-ball-640.webp 640w',
      alt: 'A yellow padel ball caught in the net',
    },
  },

  // The event in numbers (PDF p.1-2): a bento of four figures and two photos.
  league: {
    title: 'The league in numbers.',
    line: 'Played under International Padel Federation rules.',
    figures: [
      { value: '8', label: 'teams in the draw' },
      { value: '28', label: 'fixtures in the round-robin' },
      { value: '4', label: 'days of padel in Dubai' },
      { value: '1', label: 'title to win' },
    ],
    photoTall: {
      src: '/img/ready-1100.webp', srcset: '/img/ready-640.webp 640w, /img/ready-1100.webp 1100w',
      alt: 'A padel player in black waits in a ready stance, racket up, on a blue court',
    },
    photoWide: {
      src: '/img/rackets-1100.webp', srcset: '/img/rackets-640.webp 640w, /img/rackets-1100.webp 1100w',
      alt: 'Two padel rackets lying on a blue court beside a white line',
    },
  },

  // The path to the title (PDF p.2-3): four steps over one wide venue photo.
  path: {
    title: 'The path to the title.',
    steps: [
      { when: 'Day 1', name: 'The draw', text: 'Captains name their squads.' },
      { when: 'Days 2 and 3', name: 'Round-robin', text: 'Seven fixtures each. Two of three doubles matches win a fixture.' },
      { when: 'Day 4', name: 'Semi-finals', text: '1st plays 4th, 2nd plays 3rd.' },
      { when: 'Day 4', name: 'Final', text: 'One fixture for the title.' },
    ],
    photo: {
      src: '/img/venue-1600.webp', srcset: '/img/venue-960.webp 960w, /img/venue-1600.webp 1600w, /img/venue-2400.webp 2400w',
      alt: 'An empty indoor padel court with a blue floor under a high canopy roof',
    },
  },

  // Opening names (PDF p.4). Each may change once while the draw is open.
  teams: {
    title: 'The eight teams.',
    line: 'Opening names. Each team may change its name once while the draw is open.',
    photo: {
      src: '/img/squads-1100.webp', srcset: '/img/squads-640.webp 640w, /img/squads-1100.webp 1100w',
      alt: 'Four padel players shake hands across the net after a match',
    },
    list: [
      { code: 'FF', name: 'Falcon Force', style: 'Baseline power' },
      { code: 'SK', name: 'Smash Kings', style: 'Net finishing' },
      { code: 'RT', name: 'Rally Titans', style: 'Long-point control' },
      { code: 'CA', name: 'Court Aces', style: 'Pattern play' },
      { code: 'NM', name: 'Net Masters', style: 'Volley pairs' },
      { code: 'PP', name: 'Padel Panthers', style: 'Counter-attack' },
      { code: 'DD', name: 'Desert Dynamos', style: 'First-strike pace' },
      { code: 'GG', name: 'Gulf Guardians', style: 'Glass defence' },
    ],
  },

  // The gallery: four columns of photos drifting up and down, nearly full width (Padel Social gallery).
  // On a phone the first two columns show.
  gallery: {
    title: 'On court.',
    columns: [
      [['d-serve', 'A player serves, the ball high above the net'], ['d-four', 'Four women stand ready on an indoor court'], ['d-return', 'A woman in black plays a backhand on a dark blue indoor court']],
      [['d-net', 'A woman walks to the net on an indoor court'], ['d-court', 'A man in black plays a low backhand on a blue court'], ['d-rackets', 'A yellow and black racket and two balls on a blue court']],
      [['d-match', 'A player in a red and black shirt waits at the net on a blue court'], ['d-lights', 'A racket and balls at the net under floodlights'], ['d-forehand', 'A woman plays a forehand on an indoor court']],
      [['d-balls', 'A woman reaches up beside a spread of balls on court'], ['d-mono', 'A player bounces a ball on his racket, in black and white'], ['d-grip', 'Two players hold their rackets at the net']],
    ],
  },

  // On-court rules (PDF p.5): the three that matter most, the rest behind "Full rules".
  rules: {
    title: 'Match rules.',
    photo: {
      src: '/img/rules-court-1600.webp', srcset: '/img/rules-court-960.webp 960w, /img/rules-court-1600.webp 1600w',
      alt: 'The net across a blue padel court, glass walls behind',
    },
    top: [
      { name: 'Group matches', value: 'One set to six, tie-break at 6–6' },
      { name: 'Star Point', value: 'One deciding point at 40–40' },
      { name: 'Late to court', value: '10 minutes after the call, the match is lost 6–0' },
    ],
    more: [
      { name: 'Semi-finals and final', value: 'Best of three sets, no super tie-break' },
      { name: 'Serve', value: 'Underarm, at or below the waist, across the court' },
      { name: 'Everything else', value: 'International Padel Federation rules. The referee’s call is final.' },
    ],
  },

  table: {
    title: 'The league table.',
    line: 'Three points for a fixture won. The table fills in from day 2.',
    tiebreaks: [
      { name: 'Match difference', text: 'matches won minus lost' },
      { name: 'Game difference', text: 'games won minus lost' },
      { name: 'Head-to-head', text: 'the fixture between them' },
    ],
    bracket: [
      ['1st', '4th'],
      ['2nd', '3rd'],
    ],
  },

  // JOIN THE LEAGUE: no form. The button opens the visitor's email app with this message filled in.
  join: {
    title: 'Join the league.',
    line: "Players, captains and sponsors: send us a message and we'll get back to you.",
    // shown under the button, before the address, for people whose email app doesn't open
    fallback: 'Email app not opening? Write to',
    photo: {
      src: '/img/join-1600.webp', srcset: '/img/join-960.webp 960w, /img/join-1600.webp 1600w',
      alt: 'A player in a blue shirt reaches for a backhand on a dark court',
    },
    subject: "I'd like to join the Padel Masters League",
    // one entry per line; empty strings are blank lines
    body: [
      "Hi, I'd like to join the Padel Masters League.",
      '',
      'Name:',
      'Phone:',
      'Joining as (player / team captain / sponsor):',
      'Playing level:',
      '',
      'Thanks!',
    ],
  },

  contact: {
    title: 'Questions about the league?',
    photo: {
      src: '/img/lunge-1600.webp', srcset: '/img/lunge-960.webp 960w, /img/lunge-1600.webp 1600w',
      alt: 'A padel player lunges low for a backhand on a blue court',
    },
    text: 'Teams, the draw, the venue, sponsorship or press: one address for everything, and a reply from the organisers.',
  },

  // The strip of small photos above the footer's wordmark (Padel Social footer).
  footerPhotos: [
    ['f-toss', 'A player tosses the ball high to serve, black background'],
    ['f-racket', 'A blue padel racket held low at the hip'],
    ['f-step', 'A player steps in to a low ball on a blue court'],
    ['f-ball', 'A ball rolls across the court line beside a player'],
    ['f-lines', 'A padel racket lying on the blue court by a white line'],
  ],

  credit: { label: 'Built by Daydream', url: 'https://daydream.ae' },

  // Stand-in photos (shown on /credits). Free licences; credit not required but given.
  photoCredits: [
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/ZO4pHKtpn4c', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Cal Gao', source: 'Unsplash', page: 'https://unsplash.com/photos/CA3laY8sok0', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/OHau1zi6oLc', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/CNvq_LjZFB4', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Ercan Evcimen', source: 'Pexels', page: 'https://www.pexels.com/photo/32474981/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Fiqih Alfarish', source: 'Unsplash', page: 'https://unsplash.com/photos/Gqr4pHQXRQU', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/WnxmzCNuDmU', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/ScuN2Puav48', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/Jw9PEcw8d9Y', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Denisa Urluescu', source: 'Unsplash', page: 'https://unsplash.com/photos/_SUqE9XIXW8', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Erjola Qerimi', source: 'Unsplash', page: 'https://unsplash.com/photos/sibphuZs1AQ', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Fakhar Imam', source: 'Unsplash', page: 'https://unsplash.com/photos/1snWmSfIKHw', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Anhelina Vasylyk', source: 'Pexels', page: 'https://www.pexels.com/photo/35248374/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Anhelina Vasylyk', source: 'Pexels', page: 'https://www.pexels.com/photo/35248481/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Anhelina Vasylyk', source: 'Pexels', page: 'https://www.pexels.com/photo/35248501/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Critical Smith', source: 'Pexels', page: 'https://www.pexels.com/photo/32896996/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Vincenzo Morelli', source: 'Unsplash', page: 'https://unsplash.com/photos/aYTK2HNocNw', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Anhelina Vasylyk', source: 'Pexels', page: 'https://www.pexels.com/photo/35248475/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Oskar Hagberg', source: 'Unsplash', page: 'https://unsplash.com/photos/3sSbRisCnmE', licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
    { by: 'Ivan Hernández Cuevas', source: 'Pexels', page: 'https://www.pexels.com/photo/38347564/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
    { by: 'Ivan Hernández Cuevas', source: 'Pexels', page: 'https://www.pexels.com/photo/37978999/', licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
  ],
};

// Top navigation: one word per section.
export const nav = [
  { label: 'League', href: '#league' },
  { label: 'Schedule', href: '#path' },
  { label: 'Teams', href: '#teams' },
  { label: 'Rules', href: '#rules' },
  { label: 'Table', href: '#table' },
  { label: 'Join', href: '#join' },
];

// ─────────────────────────────────────────────────────────────
//  EMAIL LINKS. Every email link on the site is built here from `site.email`,
//  so changing that one address changes the nav, join, contact and footer links.
//  Subject and body are percent-encoded; line breaks are sent as CRLF (%0D%0A),
//  which every mail app (Gmail, Outlook, Apple Mail) reads as a new line.
// ─────────────────────────────────────────────────────────────
// strict encoding: also escapes ' ( ) ! * so no mail app misreads them
const enc = (t) => encodeURIComponent(t).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
const mailto = (subject, lines = []) => {
  const q = [`subject=${enc(subject)}`];
  if (lines.length) q.push(`body=${enc(lines.join('\r\n'))}`);
  return `mailto:${site.email}?${q.join('&')}`;
};
export const contactEmail = mailto('Padel Masters League');
export const joinEmail = mailto(site.join.subject, site.join.body);
