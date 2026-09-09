import type { Project } from './types';

export const projects: Project[] = [
  {
    title: 'EternaSync',
    subtitle: 'Enterprise insurance management platform',
    tags: [
      'React.js',
      'Next.js',
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'AWS',
    ],
    problem:
      'A multi-tenant insurance product needed reliable policy lifecycle workflows, secure integrations, granular permissions, reporting, and auditability at production scale.',
    solution:
      'Built and optimized React/Next.js interfaces, Node.js/NestJS services, PostgreSQL data workflows, Okta SSO, background jobs, and AWS deployment infrastructure.',
    results:
      'Improved query performance by 40%, reduced average page load time by 2 seconds, and sustained 99.9% uptime for portals serving 10,000+ users.',
    features: [
      'Policy lifecycle workflows',
      'Multi-role RBAC',
      'Okta SSO',
      'Audit logs & reporting',
      'Redis/BullMQ jobs',
    ],
    role: 'Lead Full-Stack Engineer — product delivery, architecture, integrations, performance, cloud infrastructure, and engineering leadership.',
  },
  {
    title: 'Cademys',
    subtitle: 'Learning management platform for 4,000+ registered learners',
    tags: [
      'Next.js',
      'React.js',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'AWS',
      'CodeIgniter',
    ],
    problem:
      'A legacy CodeIgniter learning platform needed ongoing product development and a path to a scalable modern architecture without disrupting active learners.',
    solution:
      'Led the technical rebuild with Next.js, React, Node.js, NestJS, PostgreSQL, and AWS while delivering course, enrollment, certificate, access, and payment workflows.',
    results:
      'Supports 4,000+ registered learners with integrated payments, protected video delivery, discounts, progress tracking, and automated order processing.',
    features: [
      'Course management',
      'Progress & certificates',
      'Multi-provider payments',
      'Coupon pricing',
      'Protected video delivery',
    ],
    role: 'Full-Stack Engineer & Technical Lead — sole owner of architecture, development, feature planning, cloud deployment, and technical decisions.',
  },
];
