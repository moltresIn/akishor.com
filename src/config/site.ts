// Single source for personal details used across the site.
export const SITE = {
  name: 'Kishor Arjunan',
  domain: 'akishor.com',
  url: 'https://akishor.com',
  tagline: 'Software engineer building backend systems, cloud infrastructure, and the product on top of them.',
  // Home page <title> and meta description: worded for search (role, employer, stack, place).
  homeTitle: 'Senior Software Engineer at araCreate India · Erode, India',
  description:
    'Senior Software Engineer at araCreate India, based in Erode, India. I build backend systems in Node.js and TypeScript, cloud infrastructure on AWS, and the product on top of them.',
  now: 'Senior Software Engineer at araCreate India, building full-stack products and cloud infrastructure.',
  location: 'Erode, India',
  email: 'akishor2001@gmail.com',
  github: 'https://github.com/moltresIn',
  linkedin: 'https://www.linkedin.com/in/kishor-arjunan/',
  os: 'https://os.akishor.com',
  stack: ['TypeScript', 'Python', 'React', 'Node.js', 'Docker', 'Kubernetes', 'AWS'],
  experience: [
    { role: 'Senior Software Engineer', org: 'araCreate India', period: '2025 — now' },
    { role: 'Technical Co-founder', org: 'Brim', period: '2024 — 2026' },
    { role: 'Full-Stack Engineer', org: 'Freelance work platform', period: '2025' },
    { role: 'Full-Stack Developer', org: 'Skypler AI', period: '2023 — 2025' },
    { role: 'B.E. Mechanical Engineering', org: 'Nandha', period: '2019 — 2023' },
  ],
} as const;
