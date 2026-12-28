// ---------------------------------------------------------------------------
// Central site identity & copy — edit everything here, nothing lives in JSX.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Helder Ribeiro Lagrisola',
  brand: 'Helder Lagrisola',
  initials: 'HL',
  role: 'Software Engineer',
  availability: 'Open to opportunities',
  location: 'Manchester, United Kingdom',
  email: 'hello@helderlagrisola.com',

  // Featured portrait (Hero).
  portrait: '/assets/portrait.jpg',

  // Display headline, split into words so each can stagger-animate.
  // Set `accent: true` to tint a word light green.
  headline: [
    { text: 'Software' },
    { text: 'engineer', accent: true },
    { text: 'building' },
    { text: 'fast,' },
    { text: 'reliable', accent: true },
    { text: 'digital' },
    { text: 'products.' },
  ],

  intro:
    'I build responsive web apps, cross-platform mobile experiences, and desktop tools — from Timor-Leste to Manchester, shipping across the full stack.',

  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/LagrisolaHelder', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'Website', href: 'https://helderlagrisola.com', icon: 'globe' },
  ],
};
