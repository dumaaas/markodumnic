export type Job = {
  company: string
  role: string
  period: string
  place: string
  summary: string
  highlights: string[]
  stack: string[]
}

export const jobs: Job[] = [
  {
    company: 'Andrex Code',
    role: 'Senior Frontend Developer',
    period: 'Nov 2023 — now',
    place: 'Remote',
    summary:
      'Lead frontend developer on a family of fleet and trucking products for the US market: ELD compliance, fleet tracking, driver safety and a single sign-on hub for trucking companies.',
    highlights: [
      'Lead on the frontend for AI ELD, Synergy ELD, Drive Poser, Driver Spot and Avanti Hub, all built in the last 3 years',
      'Map-driven fleet dashboards with real-time tracking, hours of service, logs and reports',
      'Driver safety hub with behavior tracking, crash risk alerts and driver rankings',
      'Avanti Hub: one login for every tool a trucking company uses, with role based access and shifts',
      'Long-running work on ProLogs, the first ELD product in the family',
    ],
    stack: ['React', 'TypeScript', 'JavaScript', '.NET', 'AI agents'],
  },
  {
    company: 'Freelance',
    role: 'Full-stack Developer',
    period: '2023 — now',
    place: 'Remote',
    summary: 'Private products for clients that run in production but have no public website.',
    highlights: [
      'Beach club system: sunbed rental, digital menu and ordering, with orders going live to the bar and kitchen. In use for two seasons',
      'Job platform for people from the Balkans looking for work in the US, with a full admin panel',
      'Fitness coach platform: client stats, memberships and progress tracking for trainers',
      'Dobrodošli (dobrodosli.app), my own product: a digital welcome book for apartment and holiday home hosts',
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'Firebase', 'Realtime'],
  },
  {
    company: 'Bild Studio',
    role: 'Frontend Developer',
    period: 'Jan 2021 — Apr 2024',
    place: 'Podgorica · Remote',
    summary:
      'Started at the ICT Cortex academy and grew into a product team member, building web and mobile products for clients in Montenegro, the region and the UK.',
    highlights: [
      'Telekom.me: regular frontend work on the website, landing pages and MoEngage integration',
      'Locate London: frontend for the Navigator and ChatBot, embeddable across multiple websites',
      'Balkan Transfer: airport transfer search and booking across 100+ cities',
      'Baba Ganuš: food ordering mobile app in React Native for a restaurant in Podgorica',
      'City Curator admin dashboard and a full-stack online library for ICT Cortex',
    ],
    stack: ['Vue', 'Nuxt', 'React', 'React Native', 'Next.js', 'Laravel', 'SCSS', 'Tailwind'],
  },
]

export const education = {
  school: 'University of Novi Sad, Faculty of Sciences',
  degree: "Bachelor's degree, Information Technology",
  period: '2015 — 2020',
}
