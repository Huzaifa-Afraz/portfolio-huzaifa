import type { Skill } from './types';

export const skills: Skill[] = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'React Hooks',
      'Tailwind CSS',
      'Responsive UI',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'NestJS',
      'Express.js',
      'REST APIs',
      'Service Architecture',
      'BullMQ',
    ],
  },
  {
    category: 'Auth & Security',
    items: ['JWT', 'RBAC', 'OIDC', 'Okta SSO', 'OAuth 2.0', 'API Validation'],
  },
  {
    category: 'Data & Cloud',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Prisma',
      'AWS',
      'Docker',
    ],
  },
  {
    category: 'Tooling',
    items: [
      'Git',
      'GitHub Actions',
      'CI/CD',
      'Jest',
      'Linux',
      'Nginx',
      'Agile/Scrum',
    ],
  },
];

export const strengths: string[] = [
  'Owning end-to-end delivery across frontend, backend, databases, and production support',
  'Building secure authentication with JWT, OAuth 2.0, OIDC, Okta SSO, and granular RBAC',
  'Optimizing API and database performance with indexing, pagination, caching, and query tuning',
  'Operating AWS deployments with Docker, GitHub Actions, Linux, and Nginx',
  'Turning complex insurance and education workflows into maintainable product experiences',
];
