export type Project = {
  name: string
  year: number | string
  description: string
  stack: string[]
  demo?: string
  repo?: string
  image?: string
  company?: string
  role?: string
}

const gh = (name: string) => `https://github.com/dumaaas/${name}`

// Products I built at work. Links go to the live products.
export const work: Project[] = [
  {
    name: 'Avanti Hub',
    company: 'Andrex Code',
    role: 'Lead frontend',
    year: '2023 — now',
    description:
      'One login for every tool a trucking company uses. Admins give and take access by role, plan shifts and see who is working, from one place.',
    stack: ['React', 'TypeScript', 'SSO'],
    demo: 'https://managementhub.us',
    image: '/projects/avanti-hub.webp',
  },
  {
    name: 'AI ELD',
    company: 'Andrex Code',
    role: 'Lead frontend',
    year: '2023 — now',
    description:
      'FMCSA-compliant ELD system with a map-driven fleet dashboard, reports and diagnostics. 12K+ active devices.',
    stack: ['React', 'TypeScript', 'Maps'],
    demo: 'https://ai-eld.com',
    image: '/projects/ai-eld.webp',
  },
  {
    name: 'Synergy ELD',
    company: 'Andrex Code',
    role: 'Lead frontend',
    year: '2023 — now',
    description:
      'Electronic logs, real-time fleet tracking with 90 days of route history, compliance monitoring and load integration.',
    stack: ['React', 'TypeScript', 'Maps'],
    demo: 'https://synergyeld.com',
    image: '/projects/synergy-eld.webp',
  },
  {
    name: 'Driver Spot',
    company: 'Andrex Code',
    role: 'Lead frontend',
    year: '2023 — now',
    description:
      'Driver safety hub: harsh braking, speeding and cornering tracking, crash risk alerts, driver rankings and coaching.',
    stack: ['React', 'TypeScript', 'Dashboards'],
    demo: 'https://driverspot.us',
    image: '/projects/driver-spot.webp',
  },
  {
    name: 'Drive Poser',
    company: 'Andrex Code',
    role: 'Lead frontend',
    year: '2023 — now',
    description: 'FMCSA-approved ELD and fleet management platform for trucking companies and their drivers.',
    stack: ['React', 'TypeScript'],
    demo: 'https://driveposer.us',
    image: '/projects/drive-poser.webp',
  },
  {
    name: 'ProLogs',
    company: 'Andrex Code',
    role: 'Frontend',
    year: '2023 — now',
    description: 'The first ELD product in the family: hours of service logs, fleet tracking and integrations for US carriers.',
    stack: ['React', 'JavaScript'],
    demo: 'https://prologs.us',
    image: '/projects/prologs.webp',
  },
  {
    name: 'Dobrodošli',
    company: 'My own product',
    role: 'Founder & developer',
    year: 2026,
    description:
      'Digital welcome book for people renting out apartments, flats and cottages. Arrival and key pickup, Wi-Fi, parking, check-in instructions and a map of recommendations, all on one link or QR code, translated into 30+ languages.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Firebase'],
    demo: 'https://dobrodosli.app',
    image: '/projects/dobrodosli.webp',
  },
  {
    name: 'Fitness Coach Platform',
    company: 'Freelance',
    role: 'Full product',
    year: 2023,
    description:
      'Internal app for fitness trainers: client stats, memberships and payments, progress tracking and everything else a studio needs day to day.',
    stack: ['Next.js', 'TypeScript', 'Material UI', 'Firebase'],
  },
  {
    name: 'Beach Club System',
    company: 'Freelance',
    role: 'Full product',
    year: '2025 — now',
    description:
      'Sunbed rental plus a digital menu and ordering for the same beach. Orders go live to the bar and the kitchen, where staff accept or reject them. In daily use for two seasons.',
    stack: ['React', 'TypeScript', 'Realtime'],
  },
  {
    name: 'Poslovi.us',
    company: 'Freelance',
    role: 'Full product',
    year: '2023 — now',
    description:
      'Job platform for people from the Balkans looking for work in the US: job search and applications, with a full admin panel for companies, jobs and candidates.',
    stack: ['Next.js', 'React', 'Admin panel'],
    demo: 'https://poslovi-us.vercel.app',
    image: '/projects/poslovi-us.webp',
  },
  {
    name: 'Locate London',
    company: 'Bild Studio',
    role: 'Frontend',
    year: '2021 — 2024',
    description:
      'Market entry platform for businesses expanding into the UK: an embeddable Navigator and ChatBot fed by live market data.',
    stack: ['Vue', 'Tailwind', 'Embeddable widgets'],
    demo: 'https://www.bild-studio.com/locate-london',
    image: '/projects/locate-london.webp',
  },
  {
    name: 'Telekom.me',
    company: 'Bild Studio',
    role: 'Frontend',
    year: '2021 — 2024',
    description: 'Website of Crnogorski Telekom. Landing pages, sitemap and MoEngage integration as part of the team.',
    stack: ['Nuxt', 'Vue', 'SCSS'],
    demo: 'https://telekom.me',
    image: '/projects/telekom.webp',
  },
  {
    name: 'Balkan Transfer',
    company: 'Bild Studio',
    role: 'Frontend',
    year: '2021 — 2024',
    description: 'Door-to-door airport transfers: search and booking across 100+ cities and 10+ airports.',
    stack: ['Booking flow'],
    demo: 'https://balkantransfer.com',
    image: '/projects/balkan-transfer.webp',
  },
  {
    name: 'Baba Ganuš',
    company: 'Bild Studio',
    role: 'Mobile app',
    year: '2021 — 2024',
    description: 'Food ordering mobile app for a restaurant in Podgorica.',
    stack: ['React Native', 'Mobile app'],
    demo: 'https://play.google.com/store/apps/details?id=com.bildstudio.babaganus',
    image: '/projects/baba-ganus.webp',
  },
]

// Things I built on my own time.
export const projects: Project[] = [
  {
    name: 'duma-table',
    year: 2024,
    description:
      'Open source React table component published on npm. Sorting, row selection, expandable rows and a context menu, fully typed.',
    stack: ['React', 'TypeScript', 'npm'],
    demo: 'https://generic-table.vercel.app',
    repo: gh('duma-table'),
    image: '/projects/duma-table.webp',
  },
  {
    name: 'QR Tickets',
    year: 2023,
    description:
      'Online ticket shop for a festival, with QR codes generated per ticket and a scanner for checking them at the entrance.',
    stack: ['Next.js', 'React', 'Tailwind'],
    demo: 'https://qr-tickets-jade.vercel.app/',
    repo: gh('qr-tickets'),
    image: '/projects/qr-tickets.webp',
  },
  {
    name: 'Pure Fleet',
    year: 2024,
    description: 'Website for a car care service with pick up and drop off: services, gallery and booking.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    demo: 'https://pure-fleet.vercel.app',
    image: '/projects/pure-fleet.webp',
  },
  {
    name: 'TF Capital',
    year: 2024,
    description: 'Company website for TF Capital.',
    stack: ['React', 'Tailwind'],
    demo: 'https://tf-capital-website.vercel.app',
    image: '/projects/tf-capital.webp',
  },
  {
    name: 'FinanceFlow',
    year: 2026,
    description: 'Personal finance app with email and Google sign in.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    demo: 'https://finance-app-jet-five.vercel.app',
    repo: gh('finance-app'),
    image: '/projects/finance-app.webp',
  },
  {
    name: 'Space Solutions',
    year: 2023,
    description: 'Landing page for an IT company, with language switching.',
    stack: ['Vue', 'Tailwind'],
    demo: 'https://space-solutions-landing.vercel.app',
    repo: gh('space-solutions-landing'),
    image: '/projects/space-solutions.webp',
  },
  {
    name: 'Vibe Creative',
    year: 2023,
    description: 'Website for a creative agency.',
    stack: ['Next.js', 'React', 'Tailwind'],
    demo: 'https://vibecreative.vercel.app',
    repo: gh('vibecreative'),
    image: '/projects/vibecreative.webp',
  },
  {
    name: 'Shopping Queue',
    year: 2023,
    description: 'The shopping queue algorithm problem, solved and visualized: watch customers move through the checkouts.',
    stack: ['React', 'Tailwind', 'Algorithms'],
    demo: 'https://shopping-queue-algorithm.vercel.app/',
    repo: gh('shopping-queue-algorithm'),
    image: '/projects/shopping-queue.webp',
  },
  {
    name: 'Turković Lighting',
    year: 2022,
    description: 'Company website with a product configurator for custom lighting.',
    stack: ['Vue 3', 'SCSS'],
    demo: 'https://turkovic-lighting.vercel.app/',
    repo: gh('turkovic-lighting'),
    image: '/projects/turkovic-lighting.webp',
  },
  {
    name: 'Fitness Web',
    year: 2023,
    description: 'Marketing website for a fitness studio with classes, trainers and pricing.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    demo: 'https://fitness-web-alpha.vercel.app',
    repo: gh('fitness-web'),
    image: '/projects/fitness-web.webp',
  },
  {
    name: 'Barber Reservation',
    year: 2024,
    description: 'Step by step booking flow: pick a barber, a date, a time slot and a service.',
    stack: ['React', 'Tailwind'],
    demo: 'https://barber-reservation.vercel.app',
    repo: gh('barber-reservation'),
    image: '/projects/barber-reservation.webp',
  },
  {
    name: 'Harmony Events',
    year: 2023,
    description: 'Presentational website for a music festival.',
    stack: ['Next.js', 'Tailwind'],
    demo: 'https://events-site-five.vercel.app',
    repo: gh('events-site'),
    image: '/projects/events-site.webp',
  },
  {
    name: 'Memories',
    year: 2022,
    description: 'Full-stack app for saving and sharing memories with photos.',
    stack: ['React', 'Node.js', 'MongoDB'],
    demo: 'https://dumaaas-memories.netlify.app/',
    repo: gh('memories-app'),
    image: '/projects/memories-app.webp',
  },
  {
    name: 'CV Generator',
    year: 2023,
    description: 'Fill in a form, pick a theme and download your CV as a PDF.',
    stack: ['Vue', 'html2pdf.js'],
    demo: 'https://generate-cv-free.netlify.app/',
    repo: gh('cv-generator'),
    image: '/projects/cv-generator.webp',
  },
]
