const emptyStages = () => ({
  research: [],
  ideation: [],
  prototype: [],
  impact: [],
})

export const projects = [
  {
    id: 'calm-in-chaos',
    title: 'Calm in Chaos',
    tagline: 'An offline-first mental-health PWA for conflict zones.',
    category: 'Senior Capstone',
    role: 'Front-End Developer + UX',
    tools: ['React', 'TypeScript', 'Vite', 'Lovable', 'Mapping/routing integration'],
    timeline: 'Sept 2025–May 2026',
    summary:
      'A bilingual (English/Arabic), offline-first mental-health progressive web app for conflict zones, created by a five-person team.',
    metrics: ['1st Place of 21 teams'],
    cover: '/images/calm-in-chaos/cover.svg',
    accent: '#d8b8a2',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'pdf',
          src: '/documents/calm-in-chaos-research-poster.pdf',
          title: 'Calm in Chaos research poster',
        },
      ],
      ideation: [
        {
          type: 'pdf',
          src: '/documents/calm-in-chaos-capstone-slideshow.pdf',
          title: 'Calm in Chaos capstone slideshow',
        },
        {
          type: 'text',
          heading: 'Design work',
          body: 'Wireframes, a visual design system, and screens were refined in Lovable.',
        },
      ],
      prototype: [
        {
          type: 'figma',
          embedUrl:
            'https://embed.figma.com/proto/60UnBLJ1n454RDeNgLwZbJ/Prototype?node-id=11-75&p=f&viewport=225%2C170%2C0.12&scaling=scale-down&content-scaling=fixed&starting-point-node-id=11%3A75&page-id=2%3A4&embed-host=share',
          title: 'Calm in Chaos prototype',
          aspect: '16:9',
        },
      ],
      impact: [
        {
          type: 'video',
          src: '/videos/calm-in-chaos-demo.mp4',
          title: 'Calm in Chaos demo',
          poster: '/images/calm-in-chaos/cover.svg',
        },
        {
          type: 'text',
          heading: 'Recognition',
          body: 'The project placed first among 21 teams.',
        },
      ],
    },
  },
  {
    id: 'melanincon',
    title: 'MelaninCon',
    tagline: 'TODO: add project description',
    category: 'Multimedia 1 course',
    role: 'TODO: add role',
    tools: ['Figma'],
    timeline: 'TODO: add timeline',
    summary: 'TODO: add description',
    metrics: [],
    cover: '/images/melanincon/cover.webp',
    accent: '#c59875',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'figma',
          embedUrl:
            'https://embed.figma.com/deck/F1IPugvseQsVjlArsLKTHH/Angeline-Dossen_MelaninCon_Case-Study--Copy-?node-id=1-59&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share',
          title: 'MelaninCon case study deck',
          aspect: '16:9',
        },
      ],
      ideation: [
        {
          type: 'text',
          heading: 'Ideation',
          body: 'TODO: add description',
        },
      ],
      prototype: [
        {
          type: 'figma',
          embedUrl:
            'https://embed.figma.com/proto/eHZycWHsMzgWpjPWuM0HCB/Angeline-Dossen_Multi-Media-1_Figma-Template--Copy-?node-id=5345-615&embed-host=share',
          title: 'MelaninCon prototype',
          aspect: '16:9',
        },
      ],
    },
  },
  {
    id: 'rooted',
    title: 'Rooted',
    tagline: 'A campus app shipped to the Apple App Store.',
    category: 'Mobile product',
    role: 'UX/UI Design Lead',
    tools: ['Figma'],
    timeline: 'Sept 2024–Mar 2025',
    summary:
      'An iOS app with wireframes, high-fidelity Figma prototypes, user research, and usability testing. Front-end flows were defined with backend for campus events and notifications.',
    metrics: ['500+ downloads', 'Active campus adoption'],
    cover: '/images/rooted/cover.webp',
    accent: '#a9c2a8',
    stages: {
      ...emptyStages(),
      prototype: [
        {
          type: 'figma',
          embedUrl:
            'https://embed.figma.com/proto/AIEmXUgMUlNihHBGUzEXYv/Rooted-UI-Prototype?node-id=212-817&node-type=canvas&scaling=scale-down&content-scaling=fixed&page-id=212%3A2&starting-point-node-id=212%3A817&embed-host=share',
          title: 'Rooted UI prototype',
          aspect: '16:9',
        },
      ],
      impact: [
        {
          type: 'text',
          heading: 'Shipped product',
          body: 'The iOS app was shipped to the Apple App Store and reached 500+ downloads with active campus adoption.',
        },
      ],
    },
  },
  {
    id: 'bee-responsible',
    title: 'Bee-Responsible',
    tagline: 'TODO: add project description',
    category: 'HCI course',
    role: 'TODO: add role',
    tools: ['Uizard'],
    timeline: 'TODO: add timeline',
    summary: 'TODO: add description',
    metrics: [],
    cover: '/images/bee-responsible/cover.webp',
    accent: '#d8bd72',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'image',
          src: '/images/bee-responsible/user-profile-motivations.png',
          alt: 'Bee-Responsible user profile describing Eric’s motivations',
          caption: 'User profile · motivations',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/user-profile-goals.png',
          alt: 'Bee-Responsible user profile outlining Eric’s goals and tasks',
          caption: 'User profile · goals and tasks',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/user-empathy-map.png',
          alt: 'Bee-Responsible empathy map for Eric',
          caption: 'User empathy map',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/user-empathy-journey.png',
          alt: 'Bee-Responsible user journey showing Eric’s experience',
          caption: 'User empathy journey',
        },
      ],
      ideation: [
        {
          type: 'image',
          src: '/images/bee-responsible/storyboard.png',
          alt: 'Bee-Responsible storyboard illustrating the user scenario',
          caption: 'Storyboard',
        },
      ],
      prototype: [
        {
          type: 'image',
          src: '/images/bee-responsible/first-prototype.png',
          alt: 'Bee-Responsible first prototype showing the product scan and brand confirmation flow',
          caption: 'First prototype',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/revised-prototype.png',
          alt: 'Bee-Responsible revised prototype and persona scenario',
          caption: 'First prototype · revised',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/designated-screens-1.png',
          alt: 'Bee-Responsible designated app screens with user-flow annotations',
          caption: 'Designated screens',
        },
        {
          type: 'image',
          src: '/images/bee-responsible/designated-screens-2.png',
          alt: 'Bee-Responsible additional designated app screens with user-flow annotations',
          caption: 'Designated screens · continued',
        },
        {
          type: 'uizard',
          embedUrl: 'https://app.uizard.io/p/2a135c4f/embed',
          title: 'Bee-Responsible prototype',
          aspect: '375:687',
        },
      ],
    },
  },
  {
    id: 'girl-code',
    title: 'Girl Code',
    tagline: 'A Power App supporting equitable technology recruitment.',
    category: 'Accenture Federal Services',
    role: 'Summer Analyst',
    tools: ['Microsoft Power Apps'],
    timeline: 'Jun–Aug 2023',
    summary:
      'A Microsoft Power App for equitable technology recruitment, with five modules for data tracking and workflow automation.',
    metrics: ['30% less manual coordination'],
    cover: '/images/girl-code/cover.webp',
    accent: '#b8acd2',
    stages: {
      ...emptyStages(),
      prototype: [
        {
          type: 'youtube',
          embedUrl: 'https://www.youtube.com/embed/mrP2ZaDSRs8',
          title: 'Girl Code project walkthrough',
          aspect: '16:9',
        },
      ],
      impact: [
        {
          type: 'text',
          heading: 'Workflow impact',
          body: 'The five modules for data tracking and workflow automation reduced manual coordination by 30%.',
        },
        {
          type: 'youtube',
          embedUrl: 'https://www.youtube.com/embed/mrP2ZaDSRs8',
          title: 'Girl Code project walkthrough',
          aspect: '16:9',
        },
      ],
    },
  },
  {
    id: 'tmcf-research',
    title: 'MySQL Security Research',
    tagline: 'Applied research into MySQL security vulnerabilities and mitigations.',
    category: 'TMCF Research Intern',
    role: 'Research Intern',
    tools: ['MySQL'],
    timeline: 'May–Aug 2024',
    summary:
      'Research at the Applied Research Institute (Tuskegee) identified 30+ vulnerabilities across authentication, access control, and input validation, with 60+ mitigation strategies.',
    metrics: ['30+ vulnerabilities found', '60+ mitigation strategies'],
    cover: '/images/tmcf-research/cover.webp',
    accent: '#a8bed2',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'link',
          href: 'https://sites.google.com/view/angeline-dossen/summer-research',
          label: 'Summer research project',
          description: 'Open the research project site in a new tab.',
        },
      ],
      impact: [
        {
          type: 'text',
          heading: 'Findings',
          body: 'Identified 30+ vulnerabilities across authentication, access control, and input validation, and documented 60+ mitigation strategies, including parameterized queries, RBAC, password hardening, and least privilege.',
        },
      ],
    },
  },
  {
    id: 'honeywell',
    title: 'Honeywell PDF-to-XML Pipeline',
    tagline: 'Industrial machine instructions, transformed from PDF into XML.',
    category: 'Software Engineering Intern',
    role: 'Software Engineering Intern',
    tools: ['OCR', 'LLM extraction', 'JavaScript', 'HTML', 'CSS'],
    timeline: 'May–Aug 2025',
    summary:
      'Automated conversion of industrial machine instructions from PDF to XML, with a web UI for XML preview, editing, validation, and export.',
    metrics: ['40% less manual entry', '25% fewer formatting/validation errors'],
    cover: '/images/honeywell/cover.webp',
    accent: '#d99b58',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'text',
          heading: 'Research',
          body: 'TODO: add research methods and findings',
        },
      ],
      ideation: [
        {
          type: 'text',
          heading: 'Approach',
          body: 'TODO: add design and technical decision details',
        },
      ],
      prototype: [
        {
          type: 'text',
          heading: 'PDF-to-XML workflow',
          body: 'OCR and LLM extraction support conversion. A JavaScript, HTML, and CSS interface supports XML preview, editing, validation, and export.',
        },
      ],
      impact: [
        {
          type: 'text',
          heading: 'Workflow impact',
          body: 'The pipeline reduced manual entry by 40% and reduced formatting/validation errors by 25%.',
        },
      ],
    },
  },
  {
    id: 'angel-by-design',
    title: 'Angel by Design',
    tagline: 'This portfolio, as a case study in presentation graphics.',
    category: 'Presentation Graphics course',
    role: 'TODO: add role',
    tools: ['TODO: add tools'],
    timeline: 'TODO: add timeline',
    summary: 'TODO: add description',
    metrics: [],
    cover: '/images/angel-by-design/cover.webp',
    accent: '#d3c7b1',
    stages: {
      ...emptyStages(),
      research: [
        {
          type: 'text',
          heading: 'Brand direction',
          body: 'The supplied brand direction describes the keywords Bold, Minimal, and Linework, with a warm neutral palette and a professional, thin, sharp typographic style.',
        },
        {
          type: 'pdf',
          src: '/documents/brand-identity.pdf',
          title: 'Angel by Design brand identity',
        },
      ],
      ideation: [
        {
          type: 'text',
          heading: 'Identity system',
          body: 'Brand identity, character, typography, and color. TODO: add process notes.',
        },
        {
          type: 'image',
          src: '/images/angel-by-design/brand-identity.webp',
          alt: 'Angel by Design brand identity exploration',
          caption: 'Brand identity · TODO: replace with uploaded artwork',
        },
      ],
      prototype: [
        {
          type: 'text',
          heading: 'Prototype',
          body: 'TODO: add Figma prototype link',
        },
        {
          type: 'link',
          href: '/',
          label: 'View the live portfolio',
          description: 'Open the current Angel by Design portfolio in a new tab.',
        },
      ],
      impact: [
        {
          type: 'text',
          heading: 'Impact',
          body: 'TODO: add description',
        },
      ],
    },
  },
]
