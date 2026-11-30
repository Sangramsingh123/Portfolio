/*
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE — edit this file to update the site.
 *
 *  IMAGES: drop files into  /public/images/  and reference them as
 *  "/images/<file>". Until a file exists, a styled placeholder is shown.
 *    • Profile photo   → public/images/profile.jpg
 *    • Project shots   → public/images/projects/obd-1.png, obd-2.png ...
 *                        public/images/projects/vns-1.png, vns-2.png ...
 *  Add or remove entries in each project's `images` array to match
 *  the screenshots you have.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Sangram Singh',
  firstName: 'Sangram',
  role: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'React.js Developer',
    'Node.js Engineer',
    'AI Chatbot Builder',
  ],
  tagline:
    'I build scalable web applications and AI-powered chatbots with React, Node.js, Express, MySQL and Redis.',
  photo: '/images/profile.PNG', // filename is case-sensitive on most web hosts
  location: 'Chandigarh 160015, India',
  phone: '+91 7986881190',
  email: 'sangramthakur4545@gmail.com',
  resume: '/sangram_fullstack.pdf', // file lives in /public
  resumeFileName: 'Sangram_Singh_Resume.pdf', // name the visitor's download is saved as
  socials: {
    github: '',   // e.g. 'https://github.com/your-username'
    linkedin: '', // e.g. 'https://linkedin.com/in/your-profile'
  },
}

export const summary =
  'Full Stack Developer with 3+ years of experience building scalable web applications using React.js, Node.js, Express.js, MySQL, and Redis. Experienced in AI-powered chatbot development using LangChain, OpenAI APIs, vector databases, and LLMs.'

export const stats = [
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 2, suffix: '+', label: 'Major Products Shipped' },
  { value: 15, suffix: '+', label: 'Technologies' },
  { value: 100, suffix: '%', label: 'Commitment' },
]

export const skills = [
  {
    title: 'Frontend',
    icon: 'layout',
    items: ['React.js', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'Redis'],
  },
  {
    title: 'AI & Integrations',
    icon: 'cpu',
    items: ['OpenAI API', 'LangChain', 'Vector DBs', 'LLMs / Ollama', 'WhatsApp Business API', 'SIP Providers'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'tool',
    items: ['Git', 'Linux', 'Windows', 'Postman', 'VS Code', 'MobaXterm'],
  },
]

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Virtuoso Netsoft Pvt Ltd',
    location: 'Chandigarh, India',
    period: '09/2023 – 11/2026',
    points: [
      'Developed scalable web applications using React.js, Next.js, Node.js, Express.js, and MySQL, enhancing user experience across platforms.',
      'Built RESTful APIs, integrating WhatsApp Business API, OpenAI APIs, SIP providers, and booking engines to streamline communication and service delivery.',
      'Developed AI-powered chatbot solutions using LangChain, vector databases, and LLMs.',
      'Optimized application performance and API response times, resulting in improved user satisfaction and engagement.',
    ],
  },
]

export const projects = [
  {
    id: 'obd',
    title: 'OBD Panel',
    subtitle: 'Outbound Dialer Dashboard',
    description:
      'A high-performance outbound dialer management platform for telemarketing operations, enabling businesses to run large-scale calling campaigns efficiently. Integrated SIP trunk providers for call routing, automated dialing, and real-time call monitoring. Built dashboards for agent performance tracking, campaign analytics, call statistics, and operational reporting, with Redis caching to support high concurrent call volumes.',
    features: [
      'Campaign Management & Outbound Dialing',
      'Real-Time Agent Monitoring',
      'Call Routing & SIP Integration',
      'Performance Analytics Dashboard',
      'Call Logs & Reporting',
      'Role-Based Access Control',
      'High-Performance Data Caching with Redis',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Redis', 'SIP Trunks'],
    images: [
      '/images/projects/obd-1.png',
      '/images/projects/obd-2.png',
      '/images/projects/obd-3.png',
    ],
    live: '',
    github: '',
    accent: '#22d3ee',
  },
  {
    id: 'vns',
    title: 'VNS Smart Assist',
    subtitle: 'AI Chatbot SaaS Platform',
    description:
      'A SaaS AI chatbot platform that lets businesses create, customize, and deploy intelligent chatbots powered by OpenAI models and local LLMs. Includes a management panel to tune bot personality, temperature, UI themes, fonts and conversation behavior; knowledge-base management with vector embeddings; multi-channel deployment via iframe, script embed and shareable links; plus usage tracking, billing and AI guardrails.',
    features: [
      'OpenAI GPT Models & Local LLMs',
      'Bot Personality & Behavior Customization',
      'Temperature & Response Configuration',
      'Knowledge Base Management (Add/Update/Delete)',
      'Vector Embeddings & Semantic Search',
      'Bot Guardrails & Content Moderation',
      'Script, Iframe & Direct Link Sharing',
      'Usage Tracking & Dollar-Based Billing',
      'Multi-Tenant Chatbots',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'LangChain', 'ChromaDB / FAISS', 'GPT-4 / GPT-3.5', 'Ollama / Llama'],
    images: [
      '/images/projects/vns-1.png',
      '/images/projects/vns-2.png',
      '/images/projects/vns-3.png',
      '/images/projects/vns-4.png',
      '/images/projects/vns-5.png',
    ],
    live: '',
    github: '',
    accent: '#a78bfa',
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'MMDU, Mullana — MM Institute of Computer Tech. & Business Management',
    period: '12/2023',
    score: 'GPA: 8.3 CGPA',
  },
  {
    degree: 'Bachelor of Arts (BA)',
    school: 'Postgraduate Govt. College, Sector-46, Chandigarh',
    period: '12/2021',
    score: 'Score: 65%',
  },
]
