export const heroContent = {
  name: "Mahendra Baghel",
  headline: ["One codebase.", "Every screen."],
  lead: "I’m Mahendra Baghel, Engineering Lead at Accedo.tv in Singapore. I build streaming apps for **Paramount+**, **SBS On Demand** and **Sky NZ** that feel native on a phone, a Samsung TV, a Fire Stick and a set‑top box."
};

export const platformsContent = {
  title: "Six TV platforms shipped",
  names: ["Samsung Tizen", "LG webOS", "Android TV", "Fire OS", "Apple tvOS", "Hisense Hubbl"],
  facts: [
    { num: "9+", label: "years in front-end and cross-platform engineering" },
    { num: "40%", label: "performance gain on component libraries" },
    { num: "30%", label: "less development effort through shared tooling" }
  ]
};

/* live: the public site. Its pictures are public/live/<name>-*.webp; front is the smaller screen shown beside it;
   art is the part of the TV picture without words (centre and width, 0 to 1; tallX is the centre on a phone) */
export const projectsContent = [
  {
    slug: 'sky-nz',
    live: { url: 'https://www.skygo.co.nz/', name: 'sky', front: 'phone', art: { x: 0.73, y: 0.41, w: 0.54, tallX: 0.78 } },
    num: '01',
    year: '2025 – Present',
    tag: 'OTT · React Native',
    title: 'Sky NZ — Cross-Platform OTT',
    desc: 'A single React Native codebase serving iOS, Android, and 4+ TV platforms simultaneously — without forking into platform-specific codebases.',
    outcome: 'One codebase → four+ device classes. Consistent UX across all platforms with dramatically reduced maintenance overhead.',
    stack: ['React Native', 'react-native-tvos', 'TypeScript', 'React Navigation'],
    client: 'Sky New Zealand (via Accedo.tv)',
    sub: 'Cross-Platform OTT in React Native',
    context: 'Sky NZ wanted a unified streaming experience across iOS, Android mobile, Android TV, and other CTV targets — without maintaining four separate codebases.',
    role: 'Senior engineer / co-lead on the React Native build, focused on shared mobile-and-TV navigation, focus management, and performance.',
    approach: [
      'Architected a shared React Navigation layer handling touch input on mobile and D-pad / remote input on TV from the same component tree.',
      'Solved hard TV-specific edge cases — modal and background simultaneous key event handling, focus restoration, and platform quirks across Tizen, webOS, Android TV, and Fire OS.',
      'Optimized rendering and memory use for resource-constrained TV devices.'
    ]
  },
  {
    slug: 'sbs',
    live: { url: 'https://www.sbs.com.au/ondemand/', name: 'sbs', front: 'phone', art: { x: 0.52, y: 0.42, w: 0.66, tallX: 0.63 } },
    num: '02',
    year: '2024',
    tag: 'CTV · Tech Lead',
    title: 'SBS On Demand — CTV Delivery',
    desc: "Complete CTV rebuild for Australia's public broadcaster, shipped end-to-end in 6 months across Samsung, LG, and additional TV platforms.",
    outcome: "Delivered in 6 months, end-to-end. Now serving SBS On Demand's audience across Australia.",
    stack: ['React', 'Tizen', 'webOS', 'JavaScript', 'Set-Top Boxes'],
    client: 'SBS Australia (via Accedo.tv)',
    sub: 'End-to-End CTV Delivery in 6 Months',
    context: "SBS On Demand needed a complete rebuild of their CTV experience across Samsung, LG, and other TV platforms — under an aggressive timeline.",
    role: 'Tech Lead. Owned the project end-to-end: architecture, sprint planning, code reviews, team coordination, and final delivery.',
    approach: [
      'Designed a single codebase running across Samsung Tizen, LG webOS, additional CTV platforms, and set-top boxes.',
      'Established TV-first patterns for focus, navigation, performance budgets, and analytics — patterns that became internal best practice.',
      'Coordinated a distributed team across multiple time zones through to launch.'
    ]
  },
  {
    slug: 'paramount',
    live: { url: 'https://www.paramountplus.com/', name: 'paramount', front: 'tablet', art: { x: 0.7, y: 0.35, w: 0.6, tallX: 0.8 } },
    num: '03',
    year: '2023 – 2024',
    tag: 'OTT · Architecture',
    title: 'Paramount+ — Multi-Platform Architecture',
    desc: 'Core platform architecture for Paramount+ spanning multiple CTV and set-top-box targets, designed to scale to additional regional clients.',
    outcome: 'Reusable architecture that became the foundation for further client engagements, multiplying the value of the original investment.',
    stack: ['React', 'JavaScript', 'CTV Runtimes', 'STB'],
    client: 'Paramount+ (via Accedo.tv)',
    sub: 'Multi-Platform OTT Architecture',
    context: 'Paramount+ needed a single application capable of running across many CTV and STB platforms while supporting multiple regional clients on shared core code.',
    role: 'Senior Architect. Owned the core platform functionality and engineering process.',
    approach: [
      'Built a single-codebase application running across multiple CTV and STB platforms.',
      'Defined how shared modules and platform abstractions should evolve so regional clients could reuse the same core safely.',
      'Drove the engineering process — feature development, code health, and how the platform scales.'
    ]
  },
  {
    slug: 'zs-health',
    num: '04',
    year: '2021 – 2022',
    tag: 'Enterprise · SaaS',
    title: 'Healthcare Territory Platform',
    desc: 'Google Maps–powered territory management SaaS for pharma field operations. Angular 8 → 12 migration improved performance by 20%+.',
    outcome: "Front-line decision tool for several pharma clients' field-force optimization.",
    stack: ['Angular 12', 'React', 'Google Maps API', 'TypeScript'],
    client: 'ZS Associates',
    sub: 'Maps-Powered Field Operations SaaS',
    context: 'Pharmaceutical companies needed a way to manage field operations geographically — mapping territories, MR routes, and assigned doctor locations.',
    role: 'Senior Full Stack Developer.',
    approach: [
      'Built a Google Maps–powered SaaS for drawing and managing sales territories.',
      'Surfaced analytics to distinguish high vs low-performing territories.',
      'Led Angular 8 → 12 migration improving performance by 20%+.'
    ]
  },
  {
    slug: 'dbs-connect',
    num: '05',
    year: '2022 – 2023',
    tag: 'Enterprise · FinTech',
    title: 'Credit Agricole — Internal Banking Platform',
    desc: "Custom React component library and multi-stage CI/CD pipeline for Credit Agricole CIB's corporate banking platform.",
    outcome: 'Reduced duplicated front-end effort across product teams and gave the bank a consistent baseline for new applications.',
    stack: ['React', 'TypeScript', 'REST APIs', 'CI/CD'],
    client: 'Credit Agricole CIB',
    sub: 'Component Library & CI/CD for Internal Banking',
    context: 'An internal banking platform used by relationship managers — needing a faster, more consistent way to spin up new product modules.',
    role: 'Senior Full Stack Developer.',
    approach: [
      'Built a custom React component library standardising UI elements bank-wide.',
      'Created starter templates that accelerated new product kickoff.',
      'Set up automated CI/CD with multi-stage quality gates and reporting.'
    ]
  },
  {
    slug: 'etk-finland',
    num: '06',
    year: '2019 – 2021',
    tag: 'Public Sector',
    title: 'ETK Finland — Tax & Finance Portal',
    desc: "End-to-end front-end for Finland's compliance-critical tax and financial workflow portal, built with Angular and Redux.",
    outcome: 'Multiple production modules shipped for a government-grade compliance system.',
    stack: ['Angular', 'Redux', 'JavaScript'],
    client: 'Accenture (Finnish public sector)',
    sub: 'Tax & Finance Portal',
    context: 'A portal for managing Finnish tax and financial workflows — where compliance and reliability are non-negotiable.',
    role: 'Senior Front-End Developer.',
    approach: [
      'Built end-to-end front-end modules for tax processing and financial workflows.',
      'Implemented Redux for predictable state management across large, complex forms.',
      'Migrated legacy systems to modern frameworks for scalability and security.'
    ]
  },
  {
    slug: 'bombardier',
    num: '07',
    year: '2016 – 2018',
    tag: 'Enterprise',
    title: 'Bombardier — Incident Management Portal',
    desc: "Internal incident tracking portal built from the ground up for Bombardier's cross-team operations in AngularJS.",
    outcome: "Production portal integrated into Bombardier's internal incident-management workflow.",
    stack: ['AngularJS'],
    client: 'Bombardier (via TCS)',
    sub: 'Incident Management Portal',
    context: 'Bombardier needed an internal tool for tracking and sharing the progress of operational incidents across teams in real time.',
    role: 'Front-End Developer.',
    approach: [
      'Designed and built the portal from scratch in AngularJS.',
      'Built ticket views, escalation workflows, and progress timeline components.',
      'Designed cross-team collaboration features for transparent ownership.'
    ]
  },
  {
    slug: 'golf-pride',
    num: '08',
    year: '2017 – 2018',
    tag: 'E-commerce',
    title: 'Golf Pride — E-commerce Website',
    desc: 'E-commerce website for Golf Pride, the golf grip brand.',
    stack: ['AngularJS'],
    client: 'Golf Pride (via TCS)',
    sub: 'E-commerce Website',
    context: 'Golf Pride makes grips for golf clubs and sells them online.',
    role: 'Front-End Developer.',
    approach: [
      'Worked on the front end of the storefront.',
      'Gained hands-on knowledge of e-commerce architecture and front-end SEO.'
    ]
  }
];

export const experienceContent = {
  title: "Five companies since 2016",
  intro: "From enterprise portals in Delhi to engineering lead on global OTT platforms in Singapore.",
  items: [
    {
      role: "Engineering Lead",
      company: "Accedo.tv · Singapore",
      period: "May 2023 — Present",
      body: "Leading front-end and cross-platform engineering on Paramount+, SBS On Demand, and Sky NZ. Own end-to-end delivery — architecture, sprint planning, code reviews, team coordination, and final launch. Established TV-first patterns for focus management, navigation, and performance that became internal best practice across engagements.",
      kpis: [
        { val: "6 months", desc: "SBS On Demand CTV delivered end-to-end" },
        { val: "4+ screens", desc: "Sky NZ — one React Native codebase" },
        { val: "3 clients", desc: "Paramount+, SBS On Demand, Sky NZ" },
        { val: "40%", desc: "Component library performance improvement" }
      ]
    },
    {
      role: "Senior Assoc. L2",
      company: "Credit Agricole CIB · Singapore",
      period: "Sep 2022 — Apr 2023",
      body: "Built a custom React component library standardising UI elements bank-wide for Credit Agricole CIB's internal corporate-banking platform. Created starter templates that accelerated new product kickoff. Set up a multi-stage CI/CD pipeline with automated quality gates and reporting dashboards.",
      kpis: [
        { val: "30%", desc: "Reduction in duplicated front-end effort across teams" },
        { val: "1 library", desc: "Component system serving all product teams at the bank" }
      ]
    },
    {
      role: "Sr. Full Stack Dev",
      company: "ZS Associates · Pune",
      period: "Apr 2021 — Sep 2022",
      body: "Built a Google Maps–powered healthcare territory management SaaS for pharmaceutical clients — enabling field operations teams to draw, visualise, and optimise sales territories across real-world geography. Led the Angular 8 → 12 migration and built a reusable component architecture that improved team delivery speed.",
      kpis: [
        { val: "20%", desc: "Performance gain from Angular migration" },
        { val: "Ng 12", desc: "Led Angular 8 → 12 migration end-to-end" }
      ]
    },
    {
      role: "Sr. Front-End Dev",
      company: "Accenture · Pune",
      period: "Nov 2018 — Mar 2021",
      body: "Delivered the ETK Finland tax and finance portal end-to-end. Built complex form-heavy modules with Redux state management for a compliance-critical government system. Led several Angular and React framework migrations for enterprise clients across finance and public sector.",
      kpis: [
        { val: "2+ yrs", desc: "Leading front-end on ETK Finland portal" },
        { val: "GovTech", desc: "Tax and compliance systems expertise" }
      ]
    },
    {
      role: "Front-End Developer",
      company: "TCS · Delhi",
      period: "May 2016 — Oct 2018",
      body: "First major enterprise role. Built the Bombardier Incident Management portal from scratch in AngularJS — ticket views, escalation workflows, cross-team collaboration, and progress timelines. Also worked on the Golf Pride e-commerce website.",
      kpis: [
        { val: "2 apps", desc: "Bombardier portal + Golf Pride e-commerce" }
      ]
    }
  ]
};

export const skillsContent = {
  categories: [
    {
      label: "CTV / OTT",
      skills: ["Samsung Tizen", "LG webOS", "Android TV", "Fire OS", "Apple tvOS", "Hisense Hubbl", "Set-Top Boxes"]
    },
    {
      label: "Frontend",
      skills: ["React", "React Native", "TypeScript", "Next.js", "Angular 8–15+", "Preact", "Redux", "CSS3 / SCSS"]
    },
    {
      label: "Architecture",
      skills: ["Micro-Frontend", "Component Libraries", "Cross-Platform", "State Management", "Modular Design", "Agile / Scrum"]
    },
    {
      label: "Performance",
      skills: ["Web Vitals", "Lighthouse", "Code Splitting", "Lazy Loading", "Memory Profiling", "TV-first Perf"]
    },
    {
      label: "AI-Assisted Dev",
      skills: ["Claude", "ChatGPT", "Prompt Engineering", "Coding Agents", "Codebase Audits", "Agent Debugging"]
    },
    {
      label: "Testing & Tooling",
      skills: ["Jest", "Cypress", "GitHub Actions", "Webpack / Vite", "REST APIs", "CI/CD Pipelines"]
    }
  ]
};

export const contactContent = {
  heading: "Have a screen to ship?",
  body: "I’m in Singapore and open to remote.",
  email: "mahendra.connect@outlook.com",
  links: [
    { label: "LinkedIn", val: "mahendra-baghel", link: "https://www.linkedin.com/in/mahendra-baghel/" },
    { label: "WhatsApp", val: "+91 9424 786497", link: "https://wa.me/919424786497" },
    { label: "Phone", val: "+65 8731 9500", link: "tel:+6587319500" }
  ]
};
