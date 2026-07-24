import cloud from "lucide-svelte/icons/cloud";
import workflow from "lucide-svelte/icons/workflow";

// Portfolio data - customize this with your actual information
export const personalInfo = {
  name: "Aansh Ojha",
  email: "aansh.ojha@outlook.com",
  linkedIn: "https://linkedin.com/in/aansh-ojha",
  github: "https://github.com/AanshOjha",
  leetcode: "https://leetcode.com/u/aanshojha/",
  youtube: "https://www.youtube.com/@AanshOfficial",
  hashnode: "https://aanshojha.hashnode.dev/",
  devto: "https://dev.to/aanshojha",
  website: "https://aanshojha.github.io"
};

export const about = {
  summary: "I'm a Software Engineer passionate about building intelligent, scalable applications. With experience in AI, ML, cloud platforms, and distributed systems, I enjoy turning complex ideas into reliable software. Whether it's developing AI-powered products, designing efficient APIs, or optimizing system performance, I'm always focused on creating practical solutions that are clean, scalable, and user-centric.",
  highlights: [
    "Building intelligent applications with LLMs, RAG, embeddings, and multimodal AI.",
    "Experienced in designing scalable backend applications with FastAPI, PostgreSQL, Redis, Docker, REST APIs, and asynchronous architectures.",
    "Delivered measurable performance improvements—52% lower response latency, 40% fewer LLM calls, and built enterprise AI integrations across 20+ data sources.",
  ]
};

export const experience = [
  {
    title: "AI Engineer Intern",
    company: "SmartCard AI",
    location: "Remote",
    duration: "Nov 2024 - May 2025",
    description: [
      "Designed and implemented multimodal AI ingestion pipelines using embeddings, computer vision, asynchronous processing, and secure REST APIs for structured insights, powering real-time dashboards and conversational analytics.",
      "Engineered the backend of an AI-powered analytics platform by integrating Google Gemini and developing scalable connectors for 20+ structured and unstructured data sources—including databases, Office documents, images, audio, and video—enabling unified natural-language querying across enterprise data."
    ],
    technologies: ["Gemini LLM", "Python", "Computer Vision"]
  }
];

export interface EducationItem {
  degree: string;
  school: string;
  duration: string;
  gpa?: string;
  location: string;
  coursework?: string[];
}

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    school: "Dr. APJ Abdul Kalam Technical University",
    duration: "2023 - 2027",
    gpa: "8.1",
    location: "Lucknow, Uttar Pradesh"
  }
];

export interface SkillItem {
  name: string;
  icon: string;
  color?: string;
}

export const skills: Record<string, SkillItem[]> = {
  "Programming Languages": [
    { name: "Python", icon: "https://skillicons.dev/icons?i=py", color: "from-blue-400 to-yellow-400" },
    { name: "Java", icon: "https://skillicons.dev/icons?i=java", color: "from-orange-500 to-red-500" },
    { name: "C", icon: "https://skillicons.dev/icons?i=c", color: "from-blue-500 to-indigo-500" },
    { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js", color: "from-yellow-400 to-yellow-600" },
    { name: "Bash", icon: "https://skillicons.dev/icons?i=bash", color: "from-green-400 to-emerald-600" },
    { name: "SQL", icon: "https://skillicons.dev/icons?i=mysql", color: "from-blue-400 to-cyan-500" }
  ],
  "AI/ML": [
    { name: "OpenAI API", icon: "https://img.icons8.com/fluency/48/chatgpt.png", color: "from-teal-400 to-emerald-500" },
    { name: "LangChain", icon: "https://img.icons8.com/color/48/parrot.png", color: "from-green-400 to-blue-500" },
    { name: "RAG", icon: "https://img.icons8.com/fluency/48/data-configuration.png", color: "from-purple-400 to-indigo-500" },
    { name: "Transformers", icon: "https://img.icons8.com/color/48/bot.png", color: "from-yellow-400 to-orange-500" },
    { name: "Model Fine-tuning", icon: "https://skillicons.dev/icons?i=pytorch", color: "from-red-400 to-orange-500" }
  ],
  "Frameworks": [
    { name: "FastAPI", icon: "https://skillicons.dev/icons?i=fastapi", color: "from-teal-400 to-cyan-500" },
    { name: "Flask", icon: "https://skillicons.dev/icons?i=flask", color: "from-gray-300 to-white" },
    { name: "Spring Boot", icon: "https://skillicons.dev/icons?i=spring", color: "from-green-400 to-emerald-500" }
  ],
  "Databases": [
    { name: "PostgreSQL", icon: "https://skillicons.dev/icons?i=postgres", color: "from-blue-400 to-indigo-600" },
    { name: "MySQL", icon: "https://skillicons.dev/icons?i=mysql", color: "from-blue-400 to-orange-400" },
    { name: "Redis", icon: "https://skillicons.dev/icons?i=redis", color: "from-red-500 to-rose-600" },
    { name: "Qdrant", icon: "https://img.icons8.com/fluency/48/bullseye.png", color: "from-red-400 to-purple-500" },
    { name: "ChromaDB", icon: "https://img.icons8.com/color/48/color-palette.png", color: "from-orange-400 to-yellow-500" },
    { name: "pgvector", icon: "https://skillicons.dev/icons?i=postgres", color: "from-indigo-400 to-purple-500" }
  ],
  "DevOps Technologies": [
    { name: "Kubernetes", icon: "https://skillicons.dev/icons?i=kubernetes", color: "from-blue-500 to-cyan-400" },
    { name: "Docker", icon: "https://skillicons.dev/icons?i=docker", color: "from-blue-400 to-sky-500" },
    { name: "Git", icon: "https://skillicons.dev/icons?i=git", color: "from-orange-500 to-red-500" },
    { name: "CI/CD", icon: "https://skillicons.dev/icons?i=githubactions", color: "from-blue-400 to-purple-500" },
    { name: "Linux", icon: "https://skillicons.dev/icons?i=linux", color: "from-yellow-400 to-amber-500" }
  ],
  "Cloud Platforms": [
    { name: "AWS", icon: "https://skillicons.dev/icons?i=aws", color: "from-amber-400 to-orange-500" },
    { name: "Microsoft Azure", icon: "https://skillicons.dev/icons?i=azure", color: "from-blue-400 to-sky-600" }
  ]
};

export const projects = [
  {
    title: "Yggdrasil AI Workspace",
    description: "An AI workspace that enhances LLMs with persistent memory, specialized skills, and intelligent caching for faster, context-aware task execution.",
    technologies: ["FastAPI", "Redis", "BM25", "Skills", "MCP", "PostgreSQL", "OpenAI", "Docker", "React/Vite"],
    features: [
      "Document Persistence & Memory: The system supports persistent document uploads and conversation history, allowing the AI to recall previous uploads and interactions across different chat sessions.",
      "Skill-Based Routing: The AI uses a modular routing system to handle specialized tasks. By analyzing user intent, it triggers specific skills defined in `skills.md` (e.g., Code Review, Interview Coach, Resume Review) to provide context-aware responses.",
      "Hybrid Semantic Caching: A standout feature is the use of Redis-based caching combined with vector embeddings and BM25 keyword matching. This approach reduced average response latency from 18.39s to 8.74s (a 52% improvement) and achieved a 40% cache hit rate, significantly lowering token usage and operational costs.",
      "GitHub MCP Integration: The project integrates with the GitHub Model Context Protocol (MCP) server, allowing the AI to interact directly with repositories to list files, create commits, and manage issues."
    ],
    github: "https://github.com/AanshOjha/Yggdrasil-AI",
    demo: "#",
    image: "yggdrasil.png"
  },
  {
    title: "AlgoTrade: Algorithmic Trading & Backtesting Platform",
    description: "A comprehensive full-stack trading application featuring a FastAPI backend with advanced backtesting capabilities and a Vue.js frontend with interactive charts and real-time analysis. Built for testing and analyzing multiple trading strategies with historical market data.",
    technologies: ["Yahoo Finance", "Python", "FastAPI", "Vue.js", "Trading Strategies"],
    features: [
        "Advanced Backtesting: Test trading strategies with historical market data.",
        "Real-time Analysis: Interactive charts and real-time market analysis.",
        "Multiple Strategies: Support for various algorithmic trading strategies.",
        "Performance Metrics: Comprehensive analysis of strategy performance."
    ],
    github: "https://github.com/AanshOjha/AlgoTrade",
    demo: "#",
    image: "algotrade.jpeg"
  },
  {
    title: "RecruiterIQ: Recruitment Intelligence Platform",
    description: "RecruiterIQ is a Python-powered recruitment intelligence platform that streamlines candidate evaluation and improves hiring decisions through data-driven insights.",
    technologies: ["Python"],
    features: [
        "Intelligent candidate analysis to quickly identify best-fit applicants from large talent pools.",
        "Granular role-based access control (RBAC) across Super Admin, HR Manager, Recruiter, HR Intern/Sourcer, and Hiring Manager with clearly separated permissions.",
        "End-to-end recruitment workflow efficiency, reducing manual screening effort and saving hiring time.",
        "Audit logging and operational traceability to track user actions and data changes for accountability and better compliance."
    ],
    github: "https://github.com/AanshOjha/RecruiterIQ",
    demo: "#",
    image: "#"
  },
  {
    title: "PhotoVault: Photo Management Platform",
    description: "PhotoVault is a personal photo album application built with Flask. It enables users to securely store, organize, and manage their photos, providing a simple and intuitive interface for personal photo management.",
    technologies: ["Docker", "Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
    features: [
        "User Authentication: Secure login/logout system for personal accounts.",
        "Photo Upload & Management: Easy photo uploads, organization, and viewing.",
        "Responsive Design: Mobile-friendly UI for seamless access across devices.",
        "Album Organization: Ability to create and manage multiple albums for better photo categorization."
    ],
    github: "https://github.com/AanshOjha/Flask-Login-System",
    demo: "https://photvault.onrender.com",
    image: "photovault.png"
  },
  {
    title: "ElectroMeter: Electricity Bill Generator API",
    description: "Electricity Bill Generator API is a backend service built to calculate and manage electricity bills. It provides endpoints for generating bills based on consumption, user details, and tariff rates, enabling integration with other systems or frontends.",
    technologies: ["Java", "Spring Boot", "MySQL", "REST API", "JUnit", "Docker"],
    features: [
        "Automated Bill Calculation: Computes electricity bills based on user input and usage data.",
        "RESTful API Endpoints: Provides endpoints for bill generation, retrieval, and management.",
        "User & Consumption Management: Manages user profiles and tracks electricity usage.",
        "Customizable Tariff Rates: Supports dynamic tariff/rate configuration for flexible billing."
    ],
    github: "https://github.com/AanshOjha/Electricity-Bill-Generator-API",
    demo: "#",
    image: "electrometer.png"
  }
];

export const certifications = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "2023",
    credentialId: "34AE3A90A65864B5",
    link: "https://learn.microsoft.com/en-in/users/aanshojha/credentials/34ae3a90a65864b5"
  },
  {
    name: "Docker and Kubernetes: The Complete Guide",
    issuer: "Udemy",
    date: "2024",
    credentialId: "XXXX-XXXX-XXXX-XXXX",
    link: "https://drive.google.com/file/d/1hP8HdrwModlhVcVljYXvwxcH-xqmwMuJ/view?usp=drive_link"
  }
];
