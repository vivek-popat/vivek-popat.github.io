export type ChipTone = 'mint' | 'peach' | 'lavender' | 'yellow' | 'blue' | 'pink';

export type ProjectVisualId = 'actra' | 'lexora' | 'ironhide' | 'midan' | 'portfolio';

export type DesignVisualId = 'ybaws' | 'biiibo' | 'ownersbox' | 'becosmetic' | 'lintell';

export type SkillCategoryIcon =
  | 'code'
  | 'layout'
  | 'cpu'
  | 'compass'
  | 'pen'
  | 'sparkles'
  | 'wrench';

export interface MarqueeChip {
  label: string;
  tone: ChipTone;
  icon:
    | 'calendar'
    | 'git'
    | 'grid'
    | 'layers'
    | 'briefcase'
    | 'compass'
    | 'layout'
    | 'code'
    | 'blocks'
    | 'search'
    | 'sparkles';
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface FactItem {
  label: string;
  value: string;
}

export interface OpenSourceProject {
  id: string;
  title: string;
  meta: string;
  year: string;
  role: string;
  projectType: string;
  honestyNote?: string;
  featured?: boolean;
  visual: ProjectVisualId;
  tags: string[];
  tagline: string;
  overview: string[];
  howIBuiltIt: string;
  summary?: string;
  bullets: string[];
  highlights?: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  accentTone: ChipTone;
}

export interface DesignWorkItem {
  id: string;
  title: string;
  subtitle: string;
  visual: DesignVisualId;
  tags: string[];
  url: string;
  accentTone: ChipTone;
}

export interface ServiceGroup {
  title: string;
  items: string[];
}

export interface SkillEntry {
  name: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  description?: string;
  icon: SkillCategoryIcon;
  items: SkillEntry[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  bullets: string[];
  current?: boolean;
}

export interface EducationItem {
  period: string;
  program: string;
  institution: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    initials: string;
    /** Optional path or URL to replace the VP initials tile with a photo later. */
    avatarUrl?: string;
    avatarAlt: string;
    availability: string;
    headlineLine1: string;
    headlineLine2: string;
    valueProp: string;
    location: string;
    email: string;
    phone: string;
    phoneHref: string;
    bookingUrl: string;
    studioName: string;
    studioUrl: string;
    primaryCtaLabel: string;
  };
  socialLinks: SocialLink[];
  heroCtas: {
    primary: { label: string; href: string };
    github: { label: string; href: string };
    linkedin: { label: string; href: string };
  };
  marquee: {
    statsRow: MarqueeChip[];
    skillsRow: MarqueeChip[];
  };
  about: {
    eyebrow: string;
    heading: string;
    introParagraphs: string[];
    facts: FactItem[];
    whatIDo: string[];
    alwaysLearning: string[];
    codeSnippet: {
      filename: string;
      lines: string[];
    };
    stats: StatItem[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: OpenSourceProject[];
  };
  designWork: {
    eyebrow: string;
    heading: string;
    studioCard: {
      name: string;
      description: string;
      url: string;
      ctaLabel: string;
    };
    items: DesignWorkItem[];
    services: ServiceGroup[];
    links: {
      behance: { label: string; href: string };
      dribbble: { label: string; href: string };
      bookCall: { label: string; href: string };
    };
  };
  skills: {
    eyebrow: string;
    heading: string;
    groups: SkillGroup[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    roles: ExperienceItem[];
    educationHeading: string;
    education: EducationItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
  };
  footerNav: { label: string; href: string }[];
}

export const portfolio: PortfolioData = {
  profile: {
    name: 'Vivek Popat',
    shortName: 'Vivek',
    initials: 'VP',
    avatarUrl: '/src/assets/images/vivek_minimal_avatar_1798424466490.jpg',
    avatarAlt: 'Vivek Popat portrait avatar',
    availability: 'Open to product design & build opportunities',
    headlineLine1: "Hi, I'm Vivek.",
    headlineLine2: 'Building products for the AI era.',
    valueProp:
      'Product maker & builder with a decade of UX craft. I combine product strategy, design systems, and AI engineering to go from raw concept to working web apps fast. Based in Ontario, Canada.',
    location: 'Ontario, Canada',
    email: 'vivek181994@gmail.com',
    phone: '+1 226 808 6666',
    phoneHref: 'tel:+12268086666',
    bookingUrl: 'https://cal.com/vivekpopat/',
    studioName: 'VivekPopatDesigns',
    studioUrl: 'https://vivekpopatdesigns.framer.website/',
    primaryCtaLabel: 'See projects',
  },

  heroCtas: {
    primary: { label: 'See projects', href: '#projects' },
    github: { label: 'GitHub', href: 'https://github.com/vivek-popat' },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vivek-popat-21a7bb119/',
    },
  },

  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/vivek-popat',
      handle: '@vivek-popat',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vivek-popat-21a7bb119/',
      handle: 'vivek-popat',
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/vivekpopat',
      handle: 'vivekpopat',
    },
    {
      label: 'Dribbble',
      href: 'https://dribbble.com/vivekpopat',
      handle: 'vivekpopat',
    },
    {
      label: 'Design Studio',
      href: 'https://vivekpopatdesigns.framer.website/',
      handle: 'VivekPopatDesigns',
    },
  ],

  marquee: {
    statsRow: [
      { label: 'Designing since 2014', tone: 'blue', icon: 'calendar' },
      { label: 'Zero-to-One Builds', tone: 'mint', icon: 'layers' },
      { label: 'AI-Native UX', tone: 'lavender', icon: 'sparkles' },
      { label: '5 public GitHub repos', tone: 'peach', icon: 'git' },
      { label: '327 live UI widgets', tone: 'yellow', icon: 'grid' },
      { label: 'Rapid Prototyping', tone: 'pink', icon: 'compass' },
      { label: 'End-to-End Shipping', tone: 'blue', icon: 'code' },
    ],
    skillsRow: [
      { label: 'Product Design', tone: 'peach', icon: 'compass' },
      { label: 'UI/UX Design', tone: 'pink', icon: 'layout' },
      { label: 'React + TypeScript', tone: 'blue', icon: 'code' },
      { label: 'Design Systems', tone: 'lavender', icon: 'blocks' },
      { label: 'User Research', tone: 'mint', icon: 'search' },
      { label: 'AI-Assisted Builds', tone: 'yellow', icon: 'sparkles' },
    ],
  },

  about: {
    eyebrow: 'About',
    heading: 'Product thinker. AI builder.',
    introParagraphs: [
      'From 2014 to 2022, I operated primarily within agency and product-team environments—spanning fintech, construction marketplaces, social impact, and automotive software—building component libraries, token hierarchies, and research-backed flows (interviews, usability testing, diary studies, and card sorting) designed to eliminate structural UX friction before surface polish.',
      'Since 2022, I have shifted into AI-native product engineering: vibe-coding, architecting, and deploying end-to-end applications using React, TypeScript, Tailwind CSS, and LLM-driven workflows across Claude, Gemini, ChatGPT, and Cursor. Rather than handing off static Figma specs, I ship typed UI primitives, interactive prototypes, and live builds directly to production.',
      'I’m targeting AI-focused product maker, design-systems engineering, and founding design-engineer roles where systems architecture, model-aware UX, and rapid deployment velocity compound.',
    ],
    facts: [
      { label: 'Based in', value: 'Ontario, Canada' },
      { label: 'Focus', value: 'AI-first product systems' },
      { label: 'Studio', value: 'VivekPopatDesigns' },
      { label: 'Currently', value: 'Building AI-powered products' },
    ],
    whatIDo: [
      'Product design',
      'Design systems',
      'Front-end builds',
      'Full-stack web development',
      'VR',
      'iOS & Android',
    ],
    alwaysLearning: [
      'AI agents',
      'Agentic Workflow',
      'LLM UX Patterns',
      'AI-Native Shipping',
      'MCP & Tools',
    ],
    codeSnippet: {
      filename: 'workflow.ts',
      lines: [
        'const workflow = {',
        '  idea: "validated",',
        '  stack: ["React", "TS", "Gemini"],',
        '  ship: true,',
        '};',
      ],
    },
    stats: [
      {
        value: '2014',
        label: 'Building products since',
        detail: 'Product, UI/UX Design systems',
      },
      {
        value: '5',
        label: 'Public GitHub repos',
        detail: 'Open-source web apps',
      },
    ],
  },

  projects: {
    eyebrow: 'Projects',
    heading: "Things I've built",
    intro: 'All code is public on GitHub.',
    items: [
      {
        id: 'actra',
        title: 'Actra Widget Library',
        meta: 'Open source · 2026',
        year: '2026',
        role: 'Product Design & Front-end Build',
        projectType: 'Open-source UI Library',
        featured: true,
        visual: 'actra',
        accentTone: 'blue',
        tags: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Design System',
          'Dark Mode',
        ],
        tagline:
          'A 327-widget interactive design system & playground built to eliminate UI boilerplate.',
        summary:
          'A 327-widget interactive design system & playground built to eliminate UI boilerplate.',
        overview: [
          'Actra was built as a browsable, hands-on UI widget library and playground. Instead of documenting interface patterns inside static slides, every widget is rendered live so designers and builders can inspect behavior, spacing, and theme states directly.',
          'Widgets are grouped around user intent — 11 verb groups spanning 30 shelves — paired with a keyboard-first ⌘K command palette, light/dark/auto theming, and a detail drawer for inspecting each piece up close.',
        ],
        howIBuiltIt:
          'Architected the taxonomy and system specs with Claude, prototyped interactive shelves in Gemini/AI Studio, and iterated on reusable React/TypeScript components and theming in Cursor.',
        highlights: [
          { label: 'Scope', value: '327 live widgets' },
          { label: 'Taxonomy', value: '30 shelves · 11 verb groups' },
          { label: 'Theming', value: 'Light / Dark / Auto' },
          { label: 'Navigation', value: '⌘K command palette' },
        ],
        bullets: [
          '327 live widgets organized across 30 shelves and 11 verb groups',
          '⌘K command palette for fast keyboard search and jumping between shelves',
          'Light, dark, and auto theming with an interactive detail drawer',
          'Collections, docs, and changelog views built into the playground',
        ],
        githubUrl: 'https://github.com/vivek-popat/actra-widget-library',
        liveUrl: 'https://actra-widget-library.ai.studio',
      },
      {
        id: 'lexora',
        title: 'Lexora — AI Legal Workspace',
        meta: 'Open source · 2026 · Concept build',
        year: '2026',
        role: 'Product Design & Prototyping',
        projectType: 'Concept Build · Simulated Workflows',
        honestyNote: 'Simulated',
        visual: 'lexora',
        accentTone: 'lavender',
        tags: [
          'React',
          'TypeScript',
          'Tailwind CSS',
          'Legal Tech',
          'AI Workspace',
        ],
        tagline:
          'An AI legal workspace concept exploring playbook contract review, automated risk scoring, and redlines.',
        overview: [
          'Lexora explores how complex legal contract review workflows can feel calm, transparent, and readable inside a modern AI-assisted workspace.',
          'Review flows and scoring are implemented as client-side simulated workflows to demonstrate information hierarchy, tracked redlines, and clause-library UX without claiming a production legal backend.',
        ],
        howIBuiltIt:
          'Mapped the contract-review flows and clause states in Claude, generated the initial workspace prototype in Gemini/AI Studio, and refined the simulated multi-module UI in Cursor.',
        highlights: [
          { label: 'Status', value: 'Concept · Simulated' },
          { label: 'Focus', value: 'Playbook review UX' },
          { label: 'Core Modules', value: 'Redlines & clause library' },
        ],
        bullets: [
          'Playbook contract review layout with side-by-side clause inspection',
          'Risk scoring indicators paired with clear contextual explanations',
          'Tracked redlines interface and reusable clause library view',
          'Simulated multi-module workflows demonstrating legal-tech navigation',
        ],
        githubUrl: 'https://github.com/vivek-popat/lexora-ai-legal-workspace',
      },
      {
        id: 'ironhide',
        title: 'Ironhide — Fitness Dashboard',
        meta: 'Open source · 2026',
        year: '2026',
        role: 'Product Design & Front-end Build',
        projectType: 'Open-source SaaS Dashboard',
        visual: 'ironhide',
        accentTone: 'mint',
        tags: [
          'React',
          'TypeScript',
          'Tailwind CSS',
          'SaaS Dashboard',
          'Dark Mode',
        ],
        tagline:
          'End-to-end gym operations SaaS—scheduling, billing, CRM, and a front-desk POS kiosk in one system.',
        overview: [
          'Ironhide explores end-to-end operational software for modern gyms and fitness studios, uniting front-desk speed with clear management views across scheduling, billing, and member tracking.',
          'The interface pairs crisp light and dark chromatic themes with focused sub-views so staff can jump between check-in workflows, CRM pipelines, and reports cleanly.',
        ],
        howIBuiltIt:
          'Structured the operational modules and desk workflows with Claude, prototyped the chromatic dashboard screens in Gemini/AI Studio, and handled component refactoring in Cursor.',
        highlights: [
          { label: 'Themes', value: 'Light & dark chromatic' },
          { label: 'Desk Flow', value: 'POS with PIN kiosk' },
          { label: 'Modules', value: 'Members, billing, CRM' },
        ],
        bullets: [
          'Light and dark chromatic theme system tuned for day and evening desk use',
          'Member management directory and class scheduling workflows',
          'Billing and dunning screens designed for quick exception scanning',
          'Front-desk POS interface with PIN kiosk, CRM pipeline, and reports',
        ],
        githubUrl: 'https://github.com/vivek-popat/ironhide-fitness-dashboard',
      },
      {
        id: 'midan',
        title: 'Midan Live',
        meta: 'Open source · 2026',
        year: '2026',
        role: 'Product Design & Front-end Build',
        projectType: 'Open-source Web App',
        visual: 'midan',
        accentTone: 'peach',
        tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
        tagline:
          'Four-nation sports streaming interface uniting flagship leagues and heritage sports.',
        overview: [
          'Midan Live is a sports live-streaming web app concept spanning India, Canada, the USA, and New Zealand — built to give traditional heritage disciplines the same clean broadcast shelf as flagship leagues.',
          'The layout balances multi-region browsing with lightweight card hierarchies so viewers can move across akhada kushti, kabaddi, curling, and rodeo effortlessly.',
        ],
        howIBuiltIt:
          'Planned the four-nation shelf hierarchy with ChatGPT and Claude, built the interactive streaming UI in Gemini/AI Studio, and cleaned up responsive layouts and state in Cursor.',
        highlights: [
          { label: 'Regions', value: 'IN · CA · US · NZ' },
          { label: 'Coverage', value: 'Flagship & heritage sports' },
          { label: 'Stack', value: 'React + Vite + Tailwind' },
        ],
        bullets: [
          'Four-nation live-streaming web interface covering India, Canada, USA, and New Zealand',
          'Pairs major leagues with heritage sports: akhada kushti, kabaddi, curling, and rodeo',
          'Responsive browsing grid engineered for quick scanning on desktop and mobile',
        ],
        githubUrl: 'https://github.com/vivek-popat/midan-live',
      },
      {
        id: 'portfolio',
        title: 'This Portfolio',
        meta: 'Open source',
        year: '2026',
        role: 'Design & Development',
        projectType: 'Personal Resume Site',
        visual: 'portfolio',
        accentTone: 'yellow',
        tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
        tagline:
          'A minimal one-page technical resume with light/dark themes and a floating dock.',
        overview: [
          'Designed and built as a fast, single-page technical resume summarizing career history, selected design work, and public open-source apps — with zero backend, zero tracking, and all content driven from a single typed data file.',
          'Features dual light/dark themes with zero initial flash, a floating bottom navigation dock, reduced-motion compliance, and full SEO metadata.',
        ],
        howIBuiltIt:
          'Defined the layout system and content structure with Claude, iterated directly on React, Tailwind CSS, and light/dark tokens in Gemini/AI Studio, and refined components in Cursor.',
        highlights: [
          { label: 'Architecture', value: 'Single typed data file' },
          { label: 'Theming', value: 'Flash-free light & dark' },
          { label: 'Accessibility', value: 'Reduced motion & ARIA' },
        ],
        bullets: [
          'Single-page technical resume powered by src/data/portfolio.ts',
          'Dual light/dark theme tokens with prefers-color-scheme and localStorage persistence',
          'Floating bottom-center dock with scroll-synced active section indicator',
          'SEO-ready metadata, Open Graph tags, SVG favicon, and JSON-LD Person schema',
        ],
        githubUrl: 'https://github.com/vivek-popat/vivek-popat.github.io',
        liveUrl: 'https://vivek-popat.github.io/',
      },
    ],
  },

  designWork: {
    eyebrow: 'Design Studio',
    heading: 'Selected design work',
    studioCard: {
      name: 'VivekPopatDesigns',
      description:
        'A full-service design partner for startups and established brands, bringing a user-centric approach and cross-platform responsive expertise across web, mobile, and brand identity.',
      url: 'https://vivekpopatdesigns.framer.website/',
      ctaLabel: 'Visit studio',
    },
    items: [
      {
        id: 'ybaws',
        title: 'YBAWS — Fintech Platform',
        subtitle: 'Finance platform interface & dashboard experience',
        visual: 'ybaws',
        tags: ['Product Design', 'Dashboards', 'UI/UX'],
        url: 'https://www.behance.net/gallery/122134785/YBAWS-Fintech-Platform',
        accentTone: 'blue',
      },
      {
        id: 'biiibo',
        title: 'Biiibo — Construction Marketplace',
        subtitle: 'Responsive web application across desktop, tablet & mobile',
        visual: 'biiibo',
        tags: ['Product Design', 'Responsive', 'Web Application'],
        url: 'https://www.behance.net/gallery/159559709/Biiibo',
        accentTone: 'peach',
      },
      {
        id: 'ownersbox',
        title: 'OwnersBox',
        subtitle: 'Interaction patterns, prototypes & UI system work',
        visual: 'ownersbox',
        tags: ['Product Design', 'UI/UX'],
        url: 'https://www.behance.net/gallery/91442407/OwnersBox',
        accentTone: 'lavender',
      },
      {
        id: 'be-cosmetic',
        title: 'Be Cosmetic',
        subtitle: 'Visual identity and web design direction',
        visual: 'becosmetic',
        tags: ['Branding', 'Web Design'],
        url: 'https://www.behance.net/gallery/52909831/Be-Cosmetic',
        accentTone: 'pink',
      },
      {
        id: 'lintell',
        title: 'Lintell',
        subtitle: 'Identity system, logotype & typographic craft',
        visual: 'lintell',
        tags: ['Branding', 'Logo', 'Typography'],
        url: 'https://www.behance.net/gallery/56121377/Lintell',
        accentTone: 'yellow',
      },
    ],
    services: [
      {
        title: 'UI/UX Design',
        items: ['App Design', 'Web Design', 'iOS Apps', 'Android Apps'],
      },
      {
        title: 'Product Design',
        items: [
          'Dashboards',
          'SaaS B2B & B2C',
          'Web Applications',
          'Responsive Design',
        ],
      },
      {
        title: 'Brand Design',
        items: [
          'Logo Design',
          'Social Media',
          'Google Banners',
          'Print Marketing',
        ],
      },
    ],
    links: {
      behance: { label: 'Behance', href: 'https://www.behance.net/vivekpopat' },
      dribbble: {
        label: 'Dribbble',
        href: 'https://dribbble.com/vivekpopat',
      },
      bookCall: {
        label: 'Book a Call',
        href: 'https://cal.com/vivekpopat/',
      },
    },
  },

  skills: {
    eyebrow: 'Tech Stack',
    heading: 'What I work with',
    groups: [
      {
        title: 'Languages',
        icon: 'code',
        items: [
          { name: 'TypeScript', note: 'Typed UI & data models' },
          { name: 'JavaScript', note: 'App logic & interactions' },
          { name: 'HTML', note: 'Semantic structure' },
          { name: 'CSS', note: 'Layouts, tokens & motion' },
        ],
      },
      {
        title: 'Frontend',
        icon: 'layout',
        items: [
          { name: 'React', note: 'Modular UI architecture' },
          { name: 'Vite', note: 'Fast dev & builds' },
          { name: 'Tailwind CSS', note: 'Consistent theme tokens' },
          { name: 'Motion', note: 'Subtle reveals & transitions' },
          { name: 'Responsive / Mobile-First' },
          { name: 'Design Systems' },
          { name: 'Light/Dark Theming' },
          { name: '⌘K Command Palettes' },
        ],
      },
      {
        title: 'Backend & AI APIs',
        description: 'Lightweight servers and Gemini templates.',
        icon: 'cpu',
        items: [
          { name: 'Node.js', note: 'Tooling & server runtime' },
          { name: 'Express', note: 'Simple API routes' },
          { name: 'Gemini API', note: 'AI prototype features' },
          { name: 'dotenv', note: 'Runtime configuration' },
        ],
      },
      {
        title: 'Design Tools',
        icon: 'pen',
        items: [
          { name: 'Figma', note: 'Systems & prototypes' },
          { name: 'Adobe XD', note: 'Interactive flows' },
          { name: 'Framer', note: 'Web publishing' },
        ],
      },
      {
        title: 'AI Agents',
        description: 'AI-assisted workflow from concept to code.',
        icon: 'sparkles',
        items: [
          {
            name: 'Claude',
            note: 'System architecture, PRDs, and complex reasoning',
          },
          {
            name: 'Gemini',
            note: 'Rapid prototyping & API integration in AI Studio',
          },
          {
            name: 'Cursor',
            note: 'Agentic full-stack coding & refactoring',
          },
          {
            name: 'ChatGPT',
            note: 'Edge-case research & product strategy',
          },
        ],
      },
      {
        title: 'Tools',
        icon: 'wrench',
        items: [
          { name: 'Git', note: 'Version control' },
          { name: 'GitHub', note: 'Public repositories' },
          { name: 'VS Code', note: 'Editing & debugging' },
        ],
      },
    ],
  },

  experience: {
    eyebrow: 'Experience',
    heading: "Where I've been",
    roles: [
      {
        period: 'Oct 2025 – Present',
        current: true,
        role: 'Head of Operations',
        organization: 'Axiom Logistics',
        bullets: [
          'Run daily logistics operations across fleet dispatch, safety compliance, and billing.',
          'Spot operational bottlenecks and build internal tools and automations to eliminate manual work.',
          'Standardize data, documentation, and billing workflows to keep shipments running reliably at scale.',
        ],
      },
      {
        period: 'Dec 2022 – Dec 2025',
        role: 'Principal Designer',
        organization: 'VivekPopatDesigns',
        bullets: [
          'Running the agency and taking on freelance design projects.',
          'Designed user-centric websites and brand identities for diverse clients.',
          'Presented clear design rationale tied directly to client goals.',
        ],
      },
      {
        period: 'Sep 2021 – Dec 2022',
        role: 'Senior Product Designer',
        organization: 'E INC! (TSE: EINC)',
        bullets: [
          'Conducted user research using six methods: interviews, diary studies, usability tests, metric tracking, A/B testing, and card sorting.',
          'Created wireframes, interactive prototypes, and content design across websites, blogs, marketing, and social channels.',
          'Built and maintained a centralized component library and design system.',
        ],
      },
      {
        period: 'Feb 2021 – Aug 2021',
        role: 'Product Designer',
        organization: 'Biiibo (Construction Marketplace)',
        bullets: [
          'Delivered mobile-first product design across desktop, smartphone, and tablet.',
          'Ran responsiveness and usability testing and maintained UI style guides in agile delivery.',
        ],
      },
      {
        period: 'Aug 2020 – Feb 2021',
        role: 'Product / Conversation Designer',
        organization: 'YBAWS (Finance Platform as a Service)',
        bullets: [
          'Authored scripts and flowcharts for user–AI interactions.',
          'Embedded privacy, transparency, and responsible-AI ethics into flows.',
          'Helped hire sprint team members.',
        ],
      },
      {
        period: 'Oct 2019 – Feb 2020',
        role: 'UI/UX Designer',
        organization: 'OwnersBox',
        bullets: [
          'Iterated wireframes and prototypes directly from user feedback.',
          'Designed interaction patterns, microinteractions, animations, UI guidelines, and design systems.',
        ],
      },
      {
        period: 'Jan 2018 – Mar 2019',
        role: 'UI/UX Designer',
        organization: 'Impact Guru',
        bullets: [
          'Conducted user research through interviews, surveys, and usability testing.',
          'Wrote clear UX writing and interface text across product flows.',
        ],
      },
      {
        period: 'Jul 2017 – Dec 2017',
        role: 'UI/Web Designer',
        organization: 'Grace Communication (Technology Agency)',
        bullets: [
          'Built responsive layouts, wireframes, storyboards, user flows, site maps, and UI style guides.',
        ],
      },
      {
        period: 'May 2016 – Mar 2017',
        role: 'Design Executive',
        organization: 'A&B (Digital Agency)',
        bullets: [
          'Produced UI/UX assets with Photoshop, Illustrator, InVision, Sketch, and Balsamiq, including vector assets and icons.',
        ],
      },
      {
        period: 'Mar 2014 – Jul 2014',
        role: 'UI/UX Intern',
        organization: 'Leo9 Studio (Technology Agency)',
        bullets: [
          'Created wireframes, storyboards, user flows, process flows, and site maps, and supported A/B testing of design concepts.',
        ],
      },
    ],
    educationHeading: 'Education',
    education: [
      {
        period: '2019 – 2020',
        program: 'Web Design and Development',
        institution: 'Conestoga College',
      },
      {
        period: '2014 – 2016',
        program: "Bachelor's in Information Technology",
        institution: 'Usha Pravin Gandhi College',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let's connect",
    intro:
      'Email is the fastest way to reach me — or book a quick call directly if you want to talk through a role, product, or build.',
  },

  footerNav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Design', href: '#design' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};
