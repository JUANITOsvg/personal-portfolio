// Single source of truth for page copy and links.
// Edit here; components read from this file.

export const site = {
  name: 'Juan Suazo',
  fullName: 'Juan Ignacio Suazo Verger',
  role: 'Data Strategist & Solutions Architect',
  location: 'Buenos Aires, Argentina',
  email: 'suazoverger@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-suazo-verger-42281a24a/',
  github: 'https://github.com/JUANITOss',
  resume: '/Juan-Suazo-Verger-Resume.pdf',

  // TODO: paste your Calendly 15-min event link. Empty = falls back to email.
  calendlyUrl: '',
  // Videos live in src/content/videos/*.yaml — see README.md.

  hero: {
    eyebrow: 'Data Strategy · Solutions Architecture · GenAI',
    headlineLead: 'Bridging Complex Data & AI Systems with',
    headlineAccent: 'Revenue-Driving Strategy.',
    sub: 'Data Strategist & Solutions Architect helping product and enterprise teams turn messy data estates into scalable products, lower cloud costs, and clear executive decisions.',
    trust: ['Fluent English (C1+)', 'US Timezone Overlap (GMT-3)', 'Open to Remote'],
  },

  // Real figures from the CV — keep these verifiable.
  proof: [
    { value: 200, suffix: '+', label: 'Production data pipelines owned' },
    { text: 'TB', label: 'Terabyte-scale data platforms' },
    { text: 'SWE + Product', label: 'Engineering depth with end-to-end product ownership' },
    { text: 'AI', label: 'LLM agents & MCP servers shipped' },
  ],

  platforms: ['Claude Code', 'Gemini Enterprise', 'MCP', 'LLM Agents', 'Apache Spark', 'Presto', 'Python & SQL'],

  certifications: [
    { name: 'Claude Code Architect', issuer: 'Anthropic', status: 'Earned' },
    { name: 'Gemini Enterprise Deployment', issuer: 'Google Cloud', status: 'Earned' },
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', status: 'In progress' },
    { name: 'Databricks Certified Generative AI Engineer Associate', issuer: 'Databricks', status: 'In progress' },
  ],

  pillars: [
    {
      icon: 'scales',
      title: 'Architecture & Cost Strategy',
      body: 'Evaluating build-vs-buy trade-offs and cutting cloud/data waste by 20–40%.',
      proof: 'Owned 200+ terabyte-scale pipelines — I know where platform spend actually leaks.',
    },
    {
      icon: 'bridge',
      title: 'Stakeholder & Cross-Team Alignment',
      body: 'Translating ambiguous business goals from Finance, Sales, and Product into clear technical roadmaps.',
      proof: 'Primary technical contact for infrastructure & data leadership at a Fortune 500 tech client.',
    },
    {
      icon: 'podium',
      title: 'Executive Storytelling & Demos',
      body: 'Turning complex data pipelines and AI workflows into crisp boardroom narratives and client pitches.',
      proof: 'Run discovery sessions and live demos of in-progress software for executives.',
    },
  ],

  experience: [
    {
      role: 'Software Engineer II',
      org: 'EPAM Systems · Fortune 500 tech client',
      period: 'May 2026 – Present',
      points: [
        'Primary technical contact for infrastructure & data leadership: discovery, live demos, roadmaps.',
        'Built MCP servers and LLM agents integrating open-weight models and Claude Code into data workflows.',
        'Introduced Spec-Driven Development — written specs drive AI-assisted delivery.',
      ],
    },
    {
      role: 'Data Engineer I',
      org: 'EPAM Systems · Fortune 500 tech client',
      period: 'Oct 2024 – May 2026',
      points: [
        'Owned 200+ ETL/ELT pipelines at terabyte scale (Spark, Presto, Hive).',
        'Designed the data models behind metrics and dashboards for product & infra stakeholders.',
        'Built internal Python libraries adopted by Data Science and Data Engineering teams.',
      ],
    },
    {
      role: 'Printing Equipment Technician',
      org: 'Lexington Solutions',
      period: '2019 – 2021',
      points: ['On-site support for business clients — explaining technical fixes to non-technical users.'],
    },
  ],
};

export type Site = typeof site;
