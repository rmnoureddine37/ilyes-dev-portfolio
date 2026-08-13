export const siteConfig = {
  handle: '@ilyes_dev',
  whatsappUrl: 'https://wa.me/PHONE_PLACEHOLDER',
  hero: {
    headline: 'Systems that confirm, automate, and',
    headlineAccent: "don't break",
    headlineRest: '— for real businesses.',
    subheadline:
      'Web platforms and AI automation for Algerian businesses that need systems that actually run.',
  },
  processSteps: [
    {
      id: 'discovery',
      label: 'Discovery',
      description: 'Map the workflow, constraints, and success criteria.',
    },
    {
      id: 'build',
      label: 'Build',
      description: 'Ship the core path first — clean, testable, durable.',
    },
    {
      id: 'launch',
      label: 'Launch',
      description: 'Deploy, verify edge cases, and hand over the controls.',
    },
    {
      id: 'support',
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
    oneLiner: 'Placeholder one-line description for an order management platform.',
    images: ['/images/ordershub-1.png', '/images/ordershub-2.png'],
    problem:
      'Placeholder problem text. The client needed a reliable way to track orders across channels without spreadsheet chaos. Manual updates were slow and error-prone.',
    solution:
      'Placeholder solution text. Built a focused web platform with clear order states, role-aware views, and a clean ops dashboard. Designed for daily use, not demos.',
    techStack: ['React', 'Node.js', 'Express', 'SQL'],
    liveLink: 'https://placeholder-link.com',
  },
  {
    type: 'devweb',
    slug: 'eduweb',
    title: 'EduWeb',
    oneLiner: 'Placeholder one-line description for an education web platform.',
    images: ['/images/eduweb-1.png', '/images/eduweb-2.png'],
    problem:
      'Placeholder problem text. Course and student information lived in disconnected tools. Staff spent hours reconciling data instead of teaching.',
    solution:
      'Placeholder solution text. Delivered a structured web app for content, enrollment, and progress tracking. Simple UX, durable data model, room to grow.',
    techStack: ['React', 'Tailwind', 'Node.js', 'Supabase'],
    liveLink: 'https://placeholder-link.com',
  },
  {
    type: 'devweb',
    slug: 'alma',
    title: 'ALMA',
    oneLiner: 'Placeholder one-line description for a business operations site.',
    images: ['/images/alma-1.png', '/images/alma-2.png'],
    problem:
      'Placeholder problem text. The brand needed a fast, credible web presence that matched operations on the ground. Existing pages felt dated and hard to update.',
    solution:
      'Placeholder solution text. Designed and built a polished marketing + intake site with clear CTAs and a maintainable content structure.',
    techStack: ['React', 'Tailwind', 'JavaScript'],
    liveLink: 'https://placeholder-link.com',
  },
  {
    type: 'automation',
    slug: 'keyflow',
    title: 'KeyFlow',
    oneLiner: 'Placeholder one-line description for a key delivery automation.',
    problem:
      'Placeholder problem text. Manual key and access handoffs created delays and missed confirmations. The team needed a repeatable flow with clear status.',
    solution:
      'Placeholder solution text. Automated intake, confirmation, and delivery notifications with audit-friendly logs and human fallbacks when needed.',
    workflows: [
      {
        name: 'Intake & validation flow',
        screenshot: '/images/keyflow-wf1.png',
      },
      {
        name: 'Key assignment flow',
        screenshot: '/images/keyflow-wf2.png',
      },
      {
        name: 'Delivery notification flow',
        screenshot: '/images/keyflow-wf3.png',
      },
    ],
    results: [
      {
        label: 'WhatsApp conversation',
        screenshot: '/images/keyflow-result1.png',
      },
      {
        label: 'Sheet/data result',
        screenshot: '/images/keyflow-result2.png',
      },
    ],
    techStack: ['n8n', 'WhatsApp API', 'Google Sheets', 'Supabase'],
  },
  {
    type: 'automation',
    slug: 'confirmflow',
    title: 'ConfirmFlow',
    oneLiner: 'Placeholder one-line description for order confirmation automation.',
    problem:
      'Placeholder problem text. Order confirmations were slow, inconsistent, and easy to miss after hours. Ops needed confirmation without babysitting the inbox.',
    solution:
      'Placeholder solution text. Built an AI-assisted WhatsApp confirmation system with reply handling, follow-ups, and structured logging into sheets/DB.',
    workflows: [
      {
        name: 'Order confirmation flow',
        screenshot: '/images/confirmflow-wf1.png',
      },
      {
        name: 'Reply handling flow',
        screenshot: '/images/confirmflow-wf2.png',
      },
      {
        name: 'Follow-up flow',
        screenshot: '/images/confirmflow-wf3.png',
      },
    ],
    results: [
      {
        label: 'WhatsApp conversation',
        screenshot: '/images/confirmflow-result1.png',
      },
      {
        label: 'Sheet/data result',
        screenshot: '/images/confirmflow-result2.png',
      },
    ],
    techStack: ['n8n', 'WhatsApp API', 'OpenRouter', 'Supabase'],
  },
  {
    type: 'automation',
    slug: 'hookradar',
    title: 'HookRadar',
    oneLiner: 'Placeholder one-line description for lead capture automation.',
    problem:
      'Placeholder problem text. Leads arrived from multiple sources and went cold before anyone replied. There was no single radar for hot intent.',
    solution:
      'Placeholder solution text. Wired webhooks, qualification rules, and instant alerts so the right person gets the lead while intent is still warm.',
    workflows: [
      {
        name: 'Lead capture flow',
        screenshot: '/images/hookradar-wf1.png',
      },
      {
        name: 'Qualification flow',
        screenshot: '/images/hookradar-wf2.png',
      },
      {
        name: 'Alert & routing flow',
        screenshot: '/images/hookradar-wf3.png',
      },
    ],
    results: [
      {
        label: 'WhatsApp conversation',
        screenshot: '/images/hookradar-result1.png',
      },
      {
        label: 'Sheet/data result',
        screenshot: '/images/hookradar-result2.png',
      },
    ],
    techStack: ['n8n', 'Webhooks', 'WhatsApp API', 'Supabase'],
  },
]

export function getProjectsByType(type) {
  return projects.filter((project) => project.type === type)
}
