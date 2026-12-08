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
      'Delivered multi-tenant workflows, Okta SSO with granular RBAC, a BullMQ-powered carrier-API sync with Redis caching, and AWS deployment with CI/CD.',
    features: [
      'Policy lifecycle workflows',
      'Multi-role RBAC',
      'Okta SSO',
      'Audit logs & reporting',
      'Redis/BullMQ jobs',
    ],
    role: 'Full-Stack Engineer — product delivery, architecture, integrations, performance, and cloud infrastructure.',
  },
  {
    title: 'Cademys',
    subtitle: 'Learning management platform for 6,200+ registered learners',
    tags: [
      'Next.js',
      'React.js',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'CodeIgniter',
    ],
    problem:
      'A legacy CodeIgniter learning platform needed ongoing product development and a path to a scalable modern architecture without disrupting active learners.',
    solution:
      'Led the technical rebuild with Next.js, React, Node.js, NestJS, and PostgreSQL — deployed on a Docker VPS — while delivering course, enrollment, certificate, access, and payment workflows.',
    results:
      'Supports 6,200+ registered learners with integrated payments, protected video delivery, discounts, progress tracking, and automated order processing.',
    features: [
      'Course management',
      'Progress & certificates',
      'Multi-provider payments',
      'Coupon pricing',
      'Protected video delivery',
    ],
    role: 'Co-Founder & Full-Stack Engineer — sole owner of architecture, development, feature planning, cloud deployment, and technical decisions.',
    link: 'https://cademys.com',
  },
  {
    title: 'Lemon Squeezy → Whop Migration',
    subtitle: 'Zero-disruption payment gateway switch on a live platform',
    tags: ['NestJS', 'Next.js', 'PostgreSQL', 'Whop', 'Payments', 'Webhooks'],
    problem:
      'Lemon Squeezy announced it will stop processing payments on March 31, 2027, and offered no migration path for our country. Cademys needed a new merchant of record for all international checkouts without disrupting 6,200+ learners.',
    solution:
      'Integrated Whop as a pluggable payment gateway in the NestJS backend, with test/live credentials managed from the admin dashboard. Kept the exact same checkout flow on web and mobile, took Whop live with real payments, verified it end to end, then switched off Lemon Squeezy checkout.',
    results:
      'Students kept the same Enroll button, the same steps, and instant course access after payment. The switch happened months before the deadline with no change to the buying experience.',
    features: [
      'Pluggable gateways',
      'Same checkout UX',
      'Instant access delivery',
      'Safe cut-over',
      'Merchant-of-record compliance',
    ],
    role: 'Full-Stack Engineer — gateway integration, checkout flow, cut-over plan, and compliance updates.',
    link: 'https://cademys.com',
  },
  {
    title: 'Mawsool',
    subtitle: 'B2B lead generation platform with 1B+ contacts',
    tags: [
      'React.js',
      'TypeScript',
      'REST APIs',
      'Responsive UI',
      'Data Tables',
      'CRM Integration',
    ],
    problem:
      'A B2B lead generation startup needed a high-performance product frontend — search interfaces, CRM views, campaign management, and analytics dashboards — to surface over 1 billion verified contacts in real time.',
    solution:
      'Built the full product frontend in React, including advanced lead search with multi-field filters, paginated data tables, CRM pipeline views, multi-channel campaign management UI, and analytics dashboards with real-time data.',
    results:
      'Delivered a responsive, data-dense product interface for lead search, CRM, campaigns, and analytics, used by sales teams in global and MENA markets.',
    features: [
      'Lead search & filters',
      'CRM pipeline views',
      'Campaign management UI',
      'Analytics dashboards',
      'Real-time data tables',
    ],
    role: 'Frontend Engineer — full product UI ownership including search, CRM, campaigns, analytics, and data visualization interfaces.',
    link: 'https://mawsool.tech',
  },
  {
    title: 'UIDesignz',
    subtitle: 'Company website and 10+ client projects for a top LA design agency',
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Node.js',
      'REST APIs',
      'Responsive UI',
    ],
    problem:
      'A leading UI/UX agency in Los Angeles needed a developer to build and maintain their company website and deliver production-ready frontends and full-stack applications for a pipeline of client projects across healthcare, education, and e-commerce.',
    solution:
      'Built the uidesignz.com marketing site with hand-coded HTML, CSS, and JavaScript. Delivered 10+ client projects using React, Node.js, and REST APIs — translating Figma designs into responsive, production-grade applications.',
    results:
      'Contributed to a portfolio serving 750+ companies, shipped client applications handling 500+ concurrent users, and consistently earned strong client reviews.',
    features: [
      'Agency website',
      'Client project delivery',
      'Figma-to-code workflow',
      'Responsive implementation',
      'Cross-industry work',
    ],
    role: 'Junior Full-Stack Developer — built the agency website and delivered client projects across frontend and backend during a one-year engagement.',
  },
  {
    title: 'SteamX Services',
    subtitle: 'Professional cleaning services platform for a UK-based company',
    tags: [
      'WordPress',
      'HTML',
      'CSS',
      'JavaScript',
      'Elementor',
      'Responsive UI',
    ],
    problem:
      'A professional cleaning company in England needed a modern, SEO-friendly website to showcase their services, build trust with residential and commercial clients, and generate booking inquiries.',
    solution:
      'Designed and built a responsive WordPress website with Elementor, structured around clear service pages, trust signals, contact flows, and local SEO — delivered as a client project through UIDesignz.',
    results:
      'Launched a professional web presence covering 15+ service categories, optimized for local search across multiple UK locations, with integrated contact and inquiry workflows.',
    features: [
      'Service showcase pages',
      'Contact & inquiry flows',
      'Local SEO structure',
      'Responsive design',
      'Multi-location support',
    ],
    role: 'Frontend Developer — designed and built the complete WordPress website as a client project at UIDesignz.',
  },
  {
    title: 'EternaTrust',
    subtitle: 'Digital life insurance platform trusted by 100K+ families',
    tags: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Responsive UI',
      'SEO',
    ],
    problem:
      'A digital insurance company needed a consumer-facing website that could simplify the life insurance buying experience — replacing traditional medical exams and paperwork with an instant, online quote-and-apply flow.',
    solution:
      'Built the public-facing website in Next.js with a streamlined quote engine, health questionnaire flow, product comparison pages, and conversion-optimized landing pages. Also built the EternaSync agent portal (see separate case study).',
    results:
      'Launched a platform trusted by 100K+ families, offering instant approval in 7–10 minutes with no medical exams, serving applicants aged 25–85 across multiple insurance products.',
    features: [
      'Instant quote engine',
      'Health questionnaire flow',
      'Product comparison pages',
      'Multi-carrier support',
      'AI assistant integration',
    ],
    role: 'Frontend Engineer — built the complete consumer-facing Next.js website and connected it to the EternaSync agent ecosystem.',
    link: 'https://eternatrustgroup.com',
  },
  {
    title: 'Xphyre Inc.',
    subtitle: 'Serverless backend for a multi-venture holding company platform',
    tags: [
      'AWS Lambda',
      'DynamoDB',
      'API Gateway',
      'Serverless',
      'Node.js',
    ],
    problem:
      'A holding company operating five active businesses across telecom, insurance, gaming, healthcare, and retail needed a scalable, cost-efficient backend to power its corporate platform and shared operational services.',
    solution:
      'Designed and built serverless backend services using AWS Lambda functions and DynamoDB, with API Gateway for routing — supporting the corporate website and internal operational workflows across the portfolio.',
    results:
      'Delivered a serverless architecture supporting five operating businesses and three upcoming ventures, with zero-maintenance infrastructure that scales automatically with demand.',
    features: [
      'Lambda functions',
      'DynamoDB data layer',
      'API Gateway routing',
      'Multi-business support',
      'Auto-scaling infrastructure',
    ],
    role: 'Backend Engineer — designed and built the serverless backend powering the Xphyre corporate platform at Xphyre Inc.',
  },
  {
    title: 'Xphyre Telecom',
    subtitle: 'Backend for carrier-grade voice and messaging infrastructure',
    tags: [
      'AWS Lambda',
      'DynamoDB',
      'API Gateway',
      'Serverless',
      'Node.js',
      'VoIP/SIP',
    ],
    problem:
      'A telecom subsidiary needed a robust serverless backend to support carrier-grade voice origination/termination, SIP trunking, DID provisioning, number porting workflows, and A2P messaging — all with strict compliance and real-time monitoring.',
    solution:
      'Built Lambda-based backend services with DynamoDB for managing SIP trunking configurations, DID number provisioning, porting validation workflows, call detail records, and compliance enforcement including STIR/SHAKEN and robocall mitigation.',
    results:
      'Delivered a production backend powering voice and messaging services for call centers, SaaS platforms, and enterprise clients with 24/7 NOC support and compliance-enforced operations.',
    features: [
      'SIP trunking APIs',
      'DID provisioning',
      'Number porting workflows',
      'Call detail records',
      'STIR/SHAKEN compliance',
    ],
    role: 'Backend Engineer — built the serverless Lambda + DynamoDB backend powering Xphyre Telecom\'s voice and messaging infrastructure at Xphyre Inc.',
    link: 'https://xphyretelecom.com',
  },
];
