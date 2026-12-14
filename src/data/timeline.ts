export type Year = {
  year: number
  title: string
  repos: number
  changes: { type: 'added' | 'changed'; text: string }[]
}

// Built from the dates of my GitHub repositories, newest first.
export const timeline: Year[] = [
  {
    year: 2026,
    title: 'AI agents join the workflow',
    repos: 53,
    changes: [
      { type: 'added', text: 'Launched Dobrodošli, my own product: a digital welcome book for rental hosts' },
      { type: 'added', text: 'Avanti Hub: one login and role based access for trucking companies' },
      { type: 'added', text: 'AI agents (Claude Code, Codex) as a daily part of how I build' },
      { type: 'added', text: 'Website redesign proposals for local businesses, built fast with agents' },
      { type: 'changed', text: 'This portfolio, rewritten from Nuxt 2 to React + TypeScript' },
    ],
  },
  {
    year: 2025,
    title: 'Products in production',
    repos: 5,
    changes: [
      { type: 'added', text: 'Beach club system goes live: sunbed rental, digital menu, live orders to bar and kitchen' },
      { type: 'added', text: 'Fleet dashboards, driver safety and ELD products growing at Andrex Code' },
      { type: 'added', text: 'Blender + Three.js scenes in the browser' },
    ],
  },
  {
    year: 2024,
    title: 'Leading the frontend',
    repos: 7,
    changes: [
      { type: 'changed', text: 'Left Bild Studio after more than 3 years, full focus on Andrex Code' },
      { type: 'added', text: 'Lead frontend on AI ELD, Synergy ELD, Driver Spot and Drive Poser' },
      { type: 'added', text: 'Published duma-table, a React + TypeScript table component on npm' },
    ],
  },
  {
    year: 2023,
    title: 'Senior role, TypeScript everywhere',
    repos: 37,
    changes: [
      { type: 'added', text: 'Joined Andrex Code as Senior Frontend Developer, starting on ProLogs' },
      { type: 'added', text: 'Freelance job platform for people from the Balkans looking for work in the US' },
      { type: 'added', text: 'Freelance platform for fitness trainers: stats, memberships, progress' },
      { type: 'added', text: 'Locate London Navigator and ChatBot at Bild Studio' },
      { type: 'changed', text: 'Moved new projects to TypeScript, lots of Next.js' },
    ],
  },
  {
    year: 2022,
    title: 'Web and mobile',
    repos: 15,
    changes: [
      { type: 'added', text: 'Balkan Transfer and the Baba Ganuš food ordering app at Bild Studio' },
      { type: 'added', text: 'React Native apps on the side, Vue 3 Composition API' },
      { type: 'added', text: 'Full-stack MERN app with React, Node.js and MongoDB' },
    ],
  },
  {
    year: 2021,
    title: 'First job',
    repos: 36,
    changes: [
      { type: 'added', text: 'Joined Bild Studio through the ICT Cortex academy' },
      { type: 'added', text: 'Telekom.me, City Curator and a full-stack online library in Laravel' },
      { type: 'added', text: 'Vue + Nuxt, Tailwind, Sass and a lot of Frontend Masters courses' },
    ],
  },
  {
    year: 2020,
    title: 'Graduation',
    repos: 5,
    changes: [
      { type: 'added', text: "Bachelor's degree in Information Technology, University of Novi Sad" },
      { type: 'added', text: 'Graduation project in Laravel + Vue.js, plus Spring Boot and PHP apps' },
    ],
  },
]
