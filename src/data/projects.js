export const siteConfig = {
  handle: '@ilyes_dev',
  brand: 'ilyes_dev',
  whatsappUrl: `https://wa.me/213542981434?text=${encodeURIComponent(
    "Hi Ilyes — I saw your portfolio and I'd like to talk about a project.",
  )}`,
  hero: {
    eyebrow: 'WEB DEVELOPMENT + AI AUTOMATION',
    status: 'Available for new projects',
    headline: 'Reliable web and AI systems.',
    headlineAccent: 'Reliable',
    subheadline: 'Turning ideas into systems that actually run.',
    subheadlineMore:
      'Web platforms, custom tools, and AI automation built around real business workflows — designed to make complex operations simpler, faster, and easier to manage.',
    primaryCta: 'See the work',
    secondaryCta: 'Get in touch',
    ctaCaption: 'Based in Algeria \u00B7 independent, production-focused',
  },
  processSteps: [
    {
      id: 'discovery',
      file: '01_discovery.sh',
      command: './discover.sh',
      label: 'Discovery',
      description: 'Map the workflow, constraints, and success criteria.',
    },
    {
      id: 'build',
      file: '02_build.sh',
      command: './build.sh --core',
      label: 'Build',
      description: 'Ship the core path first — clean, testable, durable.',
    },
    {
      id: 'launch',
      file: '03_launch.sh',
      command: './deploy.sh --prod',
      label: 'Launch',
      description: 'Deploy, verify edge cases, and hand over the controls.',
    },
    {
      id: 'support',
      file: '04_support.sh',
      command: './monitor.sh',
      label: 'Support',
      description: 'Monitor, iterate, and keep the system stable.',
    },
  ],
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Bootstrap',
    'Tailwind',
    'Node.js',
    'Express.js',
    'SQL',
    'n8n',
    'Git',
    'GitHub',
    'Supabase',
  ],
}

export const projects = [
  {
    type: 'devweb',
    slug: 'ordershub',
    title: 'OrdersHub',
    fileLabel: 'ordershub.case',
    oneLiner:
      'Confirm sheet orders, dispatch them to delivery, and track them with the delivery company.',
    cardImage: '/images/cards/ordershub.svg',
    liveUrl: 'https://ordershub.shop/',
    images: [
      '/images/ordershub-1.png',
      '/images/ordershub-2.png',
      '/images/ordershub-3.png',
      '/images/ordershub-4.png',
      '/images/ordershub-5.png',
      '/images/ordershub-6.png',
      '/images/ordershub-7.png',
    ],
    problem:
      'Orders arrived in spreadsheets with no reliable confirmation step. Dispatching to the delivery company was messy, and tracking shipments meant chasing status outside the same workflow. Ops had no single place to confirm, send, and follow an order through delivery.',
    solution:
      'OrdersHub ingests orders from the sheet, runs a confirmation workflow, then hands confirmed orders to the delivery partner. The platform keeps dispatch and tracking in one place so the team can see each order from intake through delivery.',
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL'],
  },
  {
    type: 'devweb',
    slug: 'eduweb',
    title: 'EduWeb',
    fileLabel: 'eduweb.case',
    oneLiner:
      'University platform for organized resources, online tests, and admin-managed teaching.',
    cardImage: '/images/cards/eduweb.svg',
    images: [
      '/images/eduweb-1.png',
      '/images/eduweb-2.png',
      '/images/eduweb-3.png',
      '/images/eduweb-4.png',
      '/images/eduweb-5.png',
    ],
    problem:
      'At an Algerian university, teaching resources were scattered and creating online tests was slow and poorly structured. Admin had weak control over how the platform was run, and students had to work around friction in search, access, and assessment.',
    solution:
      'EduWeb organizes resource search and creation alongside online tests in one platform for teachers. An admin dashboard keeps the system well managed, and the student experience is simpler: find materials, take tests, and stay oriented without extra tools.',
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL'],
  },
  {
    type: 'devweb',
    slug: 'alma',
    title: 'ALMA',
    fileLabel: 'alma.case',
    oneLiner:
      'Streetwear e-commerce with a premium storefront and a full owner dashboard.',
    cardImage: '/images/cards/alma.svg',
    images: [
      '/images/alma-1.png',
      '/images/alma-2.png',
      '/images/alma-3.png',
      '/images/alma-4.png',
      '/images/alma-5.png',
    ],
    problem:
      'The streetwear brand needed a store that looked premium, not a generic catalog. The owner also needed a complete dashboard to run catalog, orders, and day-to-day operations — not a storefront with no back office.',
    solution:
      'ALMA is a streetwear e-commerce site with a strong UI/UX on the storefront. A complete owner dashboard sits behind it so the brand can manage the shop without leaving the same system.',
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL'],
  },
  {
    type: 'automation',
    slug: 'keyflow',
    title: 'KeyFlow',
    fileLabel: 'keyflow.flow',
    oneLiner:
      '24/7 AI agent for a résidence immobilière: social leads, scoring, and classification.',
    cardImage: '/images/cards/keyflow.svg',
    problem:
      'Leads from social media for a real-estate résidence sat unanswered after hours. They were not scored, not classified, and not collected in one place the sales team could work from.',
    solution:
      'KeyFlow is an AI agent linked to the résidence’s social channels around the clock. It answers from a knowledge base, scores each lead, and classifies them into a sheet and a web dashboard.',
    workflows: [
      {
        name: 'Meta lead',
        screenshot: '/images/keyflow-wf1.png',
      },
      {
        name: 'Knowledge Engine - Ingest Document',
        screenshot: '/images/keyflow-wf2.png',
      },
      {
        name: 'Knowledge Engine - Embed Chunks',
        screenshot: '/images/keyflow-wf3.png',
      },
    ],
    results: [
      {
        label: 'Instagram result',
        screenshot: '/images/keyflow-result1.png',
      },
      {
        label: 'Instagram result',
        screenshot: '/images/keyflow-result2.png',
      },
    ],
    techStack: ['n8n', 'PostgreSQL'],
  },
  {
    type: 'automation',
    slug: 'confirmflow',
    title: 'ConfirmFlow',
    fileLabel: 'confirmflow.flow',
    oneLiner:
      'E-commerce AI that answers social leads from a knowledge base and confirms orders on WhatsApp.',
    cardImage: '/images/cards/confirmflow.svg',
    problem:
      'The store was connected to social channels, but lead replies and WhatsApp order confirmation were done by hand. Response quality varied, and confirmation lagged once orders came in.',
    solution:
      'ConfirmFlow answers incoming social leads using a knowledge base. When orders enter the system, it confirms them on WhatsApp so the team is not chasing every conversation by hand.',
    workflows: [
      {
        name: 'W1 — AI Commerce Engine (Brain)',
        screenshot: '/images/confirmflow-wf1.png',
      },
      {
        name: 'W2 — Order Automation Engine',
        screenshot: '/images/confirmflow-wf2.png',
      },
      {
        name: 'W3 — Knowledge Management Engine',
        screenshot: '/images/confirmflow-wf3.png',
      },
    ],
    results: [
      {
        label: 'WhatsApp',
        screenshot: '/images/confirmflow-result1.png',
      },
      {
        label: 'WhatsApp',
        screenshot: '/images/confirmflow-result2.png',
      },
    ],
    techStack: ['n8n', 'PostgreSQL'],
  },
  {
    type: 'automation',
    slug: 'hookradar',
    title: 'ContentScope',
    fileLabel: 'contentscope.flow',
    oneLiner:
      'Instagram competitor scrape that lands hooks, CTAs, and engagement in an ordered sheet.',
    cardImage: '/images/cards/hookradar.svg',
    problem:
      'Competitor research on Instagram was manual: hooks, CTAs, and engagement lived in notes or screenshots. There was no consistent, ordered view of what rivals posted and how it performed.',
    solution:
      'ContentScope is an AI agent that scrapes competitor Instagram accounts and writes the content into a structured sheet — hooks, CTAs, likes, comments, and related fields — ready to review without rebuilding the research each time.',
    workflows: [
      {
        name: 'Profiles capture',
        screenshot: '/images/hookradar-wf2.png',
      },
      {
        name: 'Posts capture',
        screenshot: '/images/hookradar-wf1.png',
      },
    ],
    results: [
      {
        label: 'Sheet result',
        screenshot: '/images/hookradar-result1.png',
      },
    ],
    techStack: ['n8n', 'Apify'],
  },
]

export function getProjectsByType(type) {
  return projects.filter((project) => project.type === type)
}
