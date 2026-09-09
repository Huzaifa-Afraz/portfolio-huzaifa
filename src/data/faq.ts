import type { FAQ } from './types';

export const faqs: FAQ[] = [
  {
    question: "What's your typical project timeline?",
    answer:
      "Most projects take 4–8 weeks from kickoff to launch, depending on complexity. I provide detailed timelines during the scoping phase and keep you updated with weekly progress reports.",
  },
  {
    question: 'How does your pricing work?',
    answer:
      "I offer both fixed-price and hourly engagement models. For well-defined projects, I provide a fixed quote. For ongoing work or evolving requirements, hourly billing gives you flexibility. I always provide transparent estimates upfront.",
  },
  {
    question: 'Do you work with existing codebases?',
    answer:
      "Absolutely. I regularly work with existing codebases — debugging, refactoring, adding features, and migrating legacy systems to modern stacks. I start with a thorough code audit to understand the architecture before making changes.",
  },
  {
    question: 'How do you handle deployment?',
    answer:
      "I set up CI/CD pipelines (typically GitHub Actions) that automatically test and deploy your code. I work with AWS (S3, CloudFront, Lambda, Amplify), Vercel, and other platforms depending on your needs. Zero-downtime deployments are standard.",
  },
  {
    question: 'What about post-launch support?',
    answer:
      "I offer ongoing maintenance and support packages. This includes bug fixes, performance monitoring, feature additions, and security updates. I'm committed to long-term partnerships, not just one-off projects.",
  },
];
