import type { Service } from './types';

export const services: Service[] = [
  {
    title: 'Full-Stack Web App Development',
    description:
      'End-to-end web application development using MongoDB/PostgreSQL, Express, React, and Node.js.',
    includes: [
      'Architecture design',
      'Frontend + Backend',
      'Database modeling',
      'API development',
      'Testing & deployment',
    ],
    deliverable: 'Production-ready web application shipped and deployed.',
  },
  {
    title: 'AWS Deployment & Optimization',
    description:
      'Cloud infrastructure setup, CI/CD pipelines, and performance optimization on AWS.',
    includes: [
      'S3 + CloudFront setup',
      'Lambda functions',
      'CI/CD with GitHub Actions',
      'SSL & domain config',
      'Monitoring & logging',
    ],
    deliverable: 'Fast, secure, auto-scaling cloud deployment.',
  },
  {
    title: 'API Development & Integrations',
    description:
      'RESTful API design, third-party integrations, and microservice architecture.',
    includes: [
      'REST API design',
      'Third-party API integration',
      'Payment gateway setup',
      'Email/SMS services',
      'API documentation',
    ],
    deliverable: 'Well-documented, secure APIs ready for frontend consumption.',
  },
  {
    title: 'Authentication & Access Control',
    description:
      'Enterprise-grade auth systems with SSO, RBAC, and secure session management.',
    includes: [
      'JWT/Session auth',
      'Okta OIDC/SSO',
      'Role-based permissions',
      'Multi-tenant support',
      'Security audit',
    ],
    deliverable: 'Bulletproof auth system with granular access control.',
  },
  {
    title: 'Legacy to Modern Stack Migration',
    description:
      'Modernize outdated codebases to modern stack with zero downtime migration.',
    includes: [
      'Code audit',
      'Migration strategy',
      'Incremental migration',
      'Data migration',
      'Testing & validation',
    ],
    deliverable: 'Modern, maintainable codebase with improved performance.',
  },
  {
    title: 'Bug Fixing & Performance Tuning',
    description:
      'Identify and resolve bugs, optimize performance, and improve code quality.',
    includes: [
      'Bug diagnosis',
      'Performance profiling',
      'Code refactoring',
      'Security patches',
      'Load optimization',
    ],
    deliverable: 'Stable, fast application with clean code.',
  },
];
