import type { BlogPost, Certification, Profile, Project, TimelineItem } from '../types'

// ─── IDENTITY ────────────────────────────────────────────────────────────────
export const identity = {
  name: 'Thulasi Vasan S',
  title: 'Machine Learning Engineer',
  tagline:
    'I build AI-powered applications, backend systems, and workflow automation — from RAG assistants and agentic systems to APIs and engineering-data tools.',
  email: 'tryvasan02@gmail.com',
  resumeUrl: '/resume.pdf',
  location: 'India',
  locationSub: 'Open to remote, hybrid & on-site',
  focus: 'Applied AI & Backend',
  focusSub: 'RAG, agents, APIs & automation',
  availability: 'Open to full-time roles',
  availabilitySub: 'AI, ML, backend & software engineering',
}

export const heroStats = [
  { value: '1.5+', label: 'years in ML engineering' },
  { value: '3+', label: 'years building software' },
  { value: '5', label: 'programming languages' },
]

export const heroImage = {
  src: '/images/thulasi-headshot.png',
  alt: 'Thulasi Vasan S',
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────
// Company case studies use only high-level, anonymized descriptions from the resume.
export const projects: Project[] = [
  {
    slug: 'product-support-rag-assistant',
    image: '/images/work-product-support-rag.webp',
    alt: 'Product-support RAG assistant',
    aspect: '16/9',
    category: 'Applied AI',
    categoryIcon: 'Bot',
    title: 'Product-Support RAG Assistant',
    description:
      'Built backend and agentic-AI components for a product-support assistant, including product-aware routing, knowledge retrieval, fallbacks, and grounded responses.',
    details:
      'Professional work at Invisibl Cloud. Contributed backend and agentic-AI components to a product-support assistant for a financial-services client. The system reached user acceptance testing. Client identity and internal implementation details are omitted.',
    highlights: [
      'Product-aware query routing',
      'Knowledge-base retrieval with fallback retrieval',
      'Grounded response generation',
    ],
    tech: ['Python', 'AWS Bedrock', 'AgentCore', 'Strands Agents', 'RAG', 'Lambda', 'Aurora PostgreSQL'],
    featured: true,
  },
  {
    slug: 'configurable-ai-workflow-supervisor',
    image: '/images/work-ai-workflow.webp',
    alt: 'Configurable AI workflow supervisor',
    aspect: '4/3',
    category: 'AI Workflows',
    categoryIcon: 'Workflow',
    title: 'Configurable AI Workflow Supervisor',
    description:
      'Developed reusable orchestration capabilities for long-running, multi-agent workflows with persistent state and configuration-driven execution.',
    details:
      'Professional work at Invisibl Cloud. Built workflow-supervisor capabilities around Python and FastAPI, using Burr state machines, dynamic DAG generation, persistent state, and Model Context Protocol (MCP) based service and tool selection.',
    highlights: [
      'Configuration-driven workflow generation',
      'State-machine orchestration with persistent state',
      'MCP-based service and tool selection',
    ],
    tech: ['Python', 'FastAPI', 'Burr', 'MCP', 'Dynamic DAGs', 'Elasticsearch'],
    featured: true,
  },
  {
    slug: 'engineering-document-extraction',
    image: '/images/work-document-extraction.webp',
    alt: 'Engineering document extraction APIs',
    aspect: '4/3',
    category: 'Backend Engineering',
    categoryIcon: 'FileText',
    title: 'Engineering Document Extraction APIs',
    description:
      'Developed APIs to extract tables and engineering attributes from PDF and STEP files for RFQ and cost-estimation workflows.',
    details:
      'Professional work at Invisibl Cloud. Contributed document-processing APIs that extract structured tables and engineering attributes from PDF and STEP files. Project and client details are kept high-level.',
    highlights: [
      'Structured table extraction from engineering PDFs',
      'Attribute extraction from STEP files',
      'Data for RFQ and cost-estimation workflows',
    ],
    tech: ['Python', 'REST APIs', 'PDF Processing', 'STEP'],
    featured: false,
  },
  {
    slug: 'automotive-cae-analytics',
    image: '/images/work-cae-analytics.webp',
    alt: 'Automotive simulation analytics',
    aspect: '16/9',
    category: 'Engineering Automation',
    categoryIcon: 'Chart',
    title: 'Automotive CAE Analytics',
    description:
      'Automated crash-simulation force and stroke analysis, then classified simulation responses using engineering measures.',
    details:
      'Professional work at Invisibl Cloud. Automated Force-Time, Stroke-Time, and Force-Stroke analysis, and processed displacement, energy, and cabin-acceleration measures for response classification. Specific customer and model details are omitted.',
    highlights: [
      'Automated force and stroke plots and comparisons',
      'Extracted response measures from simulation results',
      'Generated CSV, image, and visualization outputs',
    ],
    tech: ['Python', 'Altair HyperWorks', 'HyperGraph', 'HyperView', 'LS-DYNA'],
    featured: true,
  },
  {
    slug: 'loaner-device-lifecycle-platform',
    image: '/images/work-device-lifecycle.webp',
    alt: 'Loaner device lifecycle platform',
    aspect: '16/9',
    category: 'Full-Stack Engineering',
    categoryIcon: 'Code2',
    title: 'Loaner Device Lifecycle Platform',
    description:
      'Contributed Go REST APIs and authorization to an internal platform for device inventory, repair cases, assignments, returns, and payments.',
    details:
      'Professional work at Invisibl Cloud. Contributed to an internal full-stack platform for a global consumer-technology client. Work included Go APIs, JWT authorization, QR-code functions, cloud storage, and secret-management integrations. Client identity and internal system details are omitted.',
    highlights: [
      'REST APIs for loaner-device and repair-case workflows',
      'Supported JWT authorization and QR-code functions',
      'Integrated cloud storage and secret-management services',
    ],
    tech: ['Go', 'Gorilla Mux', 'React', 'TypeScript', 'MongoDB', 'JWT', 'GCP', 'Docker'],
    featured: true,
  },
  {
    slug: 'movie-review-sentiment-analysis',
    image: '/images/work-movie-sentiment.webp',
    alt: 'Movie review web application',
    aspect: '16/9',
    category: 'Full-Stack Web App',
    categoryIcon: 'MessageSquare',
    title: 'Movie Review 2.0',
    description:
      'A React movie-review frontend with sentiment-based review sorting and a published static demo.',
    details:
      'Personal project. The GitHub Pages deployment is a frontend-only demo; no backend service is deployed there. The repository also contains Flask and MongoDB backend code, plus TextBlob sentiment scoring for sorting reviews.',
    highlights: [
      'Responsive React frontend and dynamic routing',
      'TextBlob sentiment-scoring concept for reviews',
      'Static frontend demo hosted on GitHub Pages',
    ],
    tech: ['React', 'Python', 'Flask', 'MongoDB', 'TextBlob'],
    link: 'https://github.com/sasuke-uchiha12/Movie-Review-2.o',
    liveUrl: 'https://sasuke-uchiha12.github.io/Movie-Review-2.o/',
    featured: false,
  },
  {
    slug: 'mcs-website',
    image: '/images/work-mcs-website.webp',
    alt: 'Math Computing Society website',
    aspect: '16/9',
    category: 'Frontend Web Design',
    categoryIcon: 'Globe',
    title: 'MCS Website',
    description:
      'A responsive landing page for the Math Computing Society, presenting its activities, events, and learning resources.',
    details:
      'Personal frontend project for the Math Computing Society. The published GitHub Pages version is a frontend-only demo; no backend service is deployed.',
    highlights: [
      'Responsive society landing page',
      'Sections for activities, events, and resources',
      'Published as a static GitHub Pages site',
    ],
    tech: ['React', 'React Router', 'Sass', 'GitHub Pages'],
    link: 'https://github.com/sasuke-uchiha12/MCS-Website',
    liveUrl: 'https://sasuke-uchiha12.github.io/MCS-Website/',
    featured: true,
  },
  {
    slug: 'spoken-language-identification',
    image: '/images/work-language-identification.webp',
    alt: 'Spoken language identification training pipeline',
    aspect: '4/3',
    category: 'Audio Machine Learning',
    categoryIcon: 'AudioLines',
    title: 'Spoken Language Identification',
    description:
      'A fine-tuning pipeline for spoken-language identification across 22 Indian languages, using the MMS-300M speech model and an open dataset.',
    details:
      'Personal project. The repository contains a configurable training script for fine-tuning facebook/mms-300m on the badrex/nnti-dataset-full dataset. It includes validation diagnostics for per-language accuracy, confusion matrices, and speaker-level results. Model training results are not claimed here.',
    highlights: [
      'Configurable fine-tuning and evaluation pipeline',
      'Optional audio augmentation and experiment logging',
      'Per-language and speaker-level validation diagnostics',
    ],
    tech: ['Python', 'PyTorch', 'Hugging Face', 'Transformers', 'Datasets', 'scikit-learn'],
    link: 'https://github.com/sasuke-uchiha12/spoken-language-identification',
    featured: true,
  },
  {
    slug: 'e-complaint-system',
    image: '/images/work-complaint-system.webp',
    alt: 'E-Complaint System web application',
    aspect: '4/3',
    category: 'Full-Stack Web App',
    categoryIcon: 'ClipboardList',
    title: 'E-Complaint System',
    description:
      'A web application for submitting and managing complaints about electrical appliances across departments.',
    details:
      'Personal project. The public repository describes a complaint-submission form and management dashboard, built with React, Node.js, Express, and MongoDB. A live project link is listed in the repository README.',
    highlights: [
      'Complaint submission and tracking workflows',
      'Management dashboard for handling reports',
      'React frontend with an Express and MongoDB backend',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/sasuke-uchiha12/E-Complaint',
    featured: false,
  },
]

export const trustedBy = {
  heading: 'Experience Across Teams',
  subheading: 'Organizations and teams where I have studied or contributed.',
  logos: [
    { name: 'Invisibl Cloud', font: 'font-semibold' },
    { name: 'God Particles', font: '' },
    { name: 'College of Engineering, Guindy', font: '' },
    { name: 'Anna University', font: '' },
  ],
}

export const techStack = {
  frontend: ['Python', 'Go', 'JavaScript', 'TypeScript', 'SQL'],
  ai: [
    'AWS Bedrock',
    'Bedrock AgentCore',
    'Strands Agents',
    'RAG',
    'MCP',
    'FAISS',
    'Azure OpenAI',
    'PyTorch',
    'Hugging Face',
  ],
  focus:
    'Applied AI, retrieval systems, agentic workflows, backend services, cloud integrations, and dependable software engineering.',
}

export const timeline: TimelineItem[] = [
  {
    year: 'Jul 2025 — present',
    role: 'Machine Learning Engineer — Invisibl Cloud',
    description:
      'Building applied-AI systems, backend services, and automation for engineering workflows.',
    details: [
      'Across full-time and internship roles at Invisibl Cloud (Jan 2025–present), built backend and agentic-AI components for a product-support RAG assistant that reached user acceptance testing, using AWS Bedrock, AgentCore, Strands Agents, product-aware routing, retrieval, and grounded responses.',
      'Engineered reusable workflow-supervisor capabilities for long-running multi-agent workflows with Python, FastAPI, Burr state machines, dynamic DAG generation, persistent state, and MCP-based tool selection.',
      'Developed APIs to extract tables and engineering attributes from PDF and STEP files for RFQ and cost-estimation workflows.',
      'Automated CAE result analysis across five simulation models, producing force and stroke comparisons, plots, CSVs, images, and visualization outputs.',
      'Contributed Go REST APIs to a loaner-device and repair-case platform, including MongoDB-backed workflows and JWT authorization.',
    ],
    type: 'work',
    current: true,
  },
  {
    year: 'Jan 2025 — Jun 2025',
    role: 'Machine Learning Engineer Intern — Invisibl Cloud',
    description:
      'Joined as a Machine Learning Engineer Intern and moved into a full-time role in July 2025.',
    type: 'work',
  },
  {
    year: 'Jul 2023 — Dec 2023',
    role: 'Web Developer Intern — God Particles',
    description:
      'Developed web applications with React and Angular, an Angular HRMS, and e-commerce sites using WordPress and Shopify.',
    type: 'work',
  },
  {
    year: '2020 — 2025',
    role: 'Integrated M.Sc. in Information Technology',
    description:
      'College of Engineering, Guindy, Anna University.',
    type: 'education',
  },
]

export const certifications: Certification[] = [
  {
    title: 'Agents and Workflows',
    issuer: 'OpenAI',
    date: 'Aug 2026',
    credentialId: 'twptnvu73f',
    url: 'https://academy.openai.com/public/certificate/twptnvu73f',
    description: 'Completed OpenAI Academy’s course on AI agents, LLM-powered workflows, tool use, orchestration, and designing reliable agentic systems.',
    skills: ['AI Agents', 'Agentic AI Development', 'LLM Workflows', 'Tool Use', 'Orchestration'],
  },
  {
    title: 'AI Agents Fundamentals',
    issuer: 'Hugging Face',
    date: 'Aug 2026',
    credentialId: 'sasuke-uchiha12',
    url: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/sasuke-uchiha12/2026-08-09.png',
    description: 'Completed Unit 1 of the Hugging Face Agents Course, covering LLMs, messages and special tokens, tool use, the Thought–Action–Observation cycle, ReAct, and a first agent with smolagents.',
    skills: ['AI Agents', 'Large Language Models', 'Tool Use', 'ReAct', 'smolagents'],
  },
  {
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: 'Aug 2026',
    credentialId: 'uz2ih2rm5d8j',
    url: 'https://verify.skilljar.com/c/uz2ih2rm5d8j',
    description: 'Completed advanced MCP training covering sampling, roots, logging, progress notifications, JSON message types, STDIO and Streamable HTTP transports, and state management.',
    skills: ['Model Context Protocol', 'Client–Server Model', 'Sampling', 'Transports', 'State Management'],
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    date: 'Jul 2026',
    credentialId: 'hgokbtn66wjt',
    url: 'https://verify.skilljar.com/c/hgokbtn66wjt',
    description: 'Completed Anthropic Academy’s MCP course covering architecture, clients and servers, tools, resources, prompts, context handling, and Python integrations.',
    skills: ['Model Context Protocol', 'MCP Server Development', 'Tools', 'Resources', 'Python'],
  },
  {
    title: 'Cloud Technical Series: AI Deep Dive',
    issuer: 'Google Cloud Asia Pacific',
    date: 'Feb 2025',
    url: 'https://www.credential.net/fc0ed33e-c2a0-4a13-a2a0-4ff77193102e#acc.1Eb0Jwpg',
    description: 'Attended three or more sessions on generative AI, Gemini, prompt engineering, AI agents, Vertex AI, and AI-driven infrastructure.',
    skills: ['Artificial Intelligence', 'Google Gemini', 'Prompt Engineering', 'AI Agents', 'Vertex AI'],
  },
  {
    title: 'IBM Z Day 2024 — Security',
    issuer: 'BeMyApp',
    date: 'Oct 2024',
    credentialId: 'fb70ffdf-c98d-4c36-91db-64a3f18f61b3',
    url: 'https://www.virtualbadge.io/certificate-validator?credential=fb70ffdf-c98d-4c36-91db-64a3f18f61b3',
    skills: ['Security'],
  },
  {
    title: 'IBM Z Day 2024 — AI & Data',
    issuer: 'BeMyApp',
    date: 'Oct 2024',
    credentialId: '86c406f0-7891-4ee4-bfb7-1b932d87b412',
    url: 'https://www.virtualbadge.io/certificate-validator?credential=86c406f0-7891-4ee4-bfb7-1b932d87b412',
    skills: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    title: 'Data Structures & Algorithms Essentials using C++',
    issuer: 'System Design Master',
    date: 'Oct 2024',
    credentialId: 'UC-137c9fcf-11bf-4584-9fc9-3222d029f866',
    url: 'https://www.udemy.com/certificate/UC-137c9fcf-11bf-4584-9fc9-3222d029f866/',
    skills: ['C++', 'Data Structures', 'Algorithms', 'Problem Solving'],
  },
]

export const about = {
  image: '/images/e636d5f8-9fec-44fe-b4dd-4ccb5a90c3da_1600w.jpg',
  imageAlt: 'Green illustration of an engineer working with digital systems',
  bio: "I'm Thulasi, a Machine Learning Engineer at Invisibl Cloud and an Integrated M.Sc. IT graduate from the College of Engineering, Guindy, Anna University. My work brings together applied AI and software engineering: I've contributed to RAG assistants, multi-agent workflows, backend APIs, and automation for engineering data. I enjoy working across the full system — from retrieval and orchestration to the services that make a product useful and reliable.",
  stats: [
    { value: '3+', label: 'Years building software' },
    { value: '5', label: 'Programming languages' },
  ],
  currentlyLearning:
    'I’m focused on applied AI, backend engineering, system design, and strengthening the software engineering fundamentals behind reliable products.',
}

export const social = {
  twitter: '',
  github: 'https://github.com/sasuke-uchiha12',
  website: '',
  linkedin: 'https://www.linkedin.com/in/thulasi-vasan-s/',
  bookingUrl: '',
}

export const footerTagline = 'Build with AI.'
export const footerCredit = 'Thulasi Vasan S'

// No Thulasi-authored blog posts have been selected for publication yet.
export const blogPosts: BlogPost[] = []

export const profile: Profile = {
  identity,
  heroStats,
  heroImage,
  about,
  social,
  techStack,
  footerTagline,
  footerCredit,
}
