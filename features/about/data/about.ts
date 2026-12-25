import type { AboutData } from "../types";

export const aboutData: AboutData = {
  description: [
    "I'm a Full-Stack Developer with 2.6 years of professional experience building web applications, working across both frontend and backend development. I enjoy solving engineering challenges and building products that balance functionality, performance, and user experience.",
    "My experience includes working with the MERN stack, Next.js, TypeScript, GraphQL, PostgreSQL, and AWS. I have worked on developing REST and GraphQL APIs, designing database structures, implementing authentication systems, and building responsive user interfaces. I focus on writing clean, maintainable code and developing applications with a strong foundation in scalability and performance.",
    "Beyond professional experience, I enjoy building side projects and exploring emerging technologies, particularly AI and LLM integration. I'm always looking to expand my knowledge, improve my engineering skills, and build practical solutions that turn ideas into meaningful products.",
  ],

  photoCaption: "Photo of Aditya",

  highlights: [
    {
      icon: "rocket",
      title: "Building Products",
      description: "Creating applications that solve real problems.",
    },
    {
      icon: "palette",
      title: "User-Centered Engineering",
      description: "Crafting intuitive interfaces backed by robust architecture.",


    },
    {
      icon: "zap",
      title: "Performance",
      description: "Fast, responsive, and optimized experiences.",
    },
    {
      icon: "book",
      title: "Continuous Learning",
      description: "Always exploring new technologies and ideas.",
    },
  ],

  techStack: [
    {
      id: "programming-languages",
      label: "Programming Languages",
      items: [
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      items: [
        { name: "React.js", icon: "react" },
        { name: "Next.js", icon: "next" },
        { name: "Tailwind CSS", icon: "tailwind" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      items: [
        { name: "Node.js", icon: "node" },
        { name: "Express.js", icon: "express" },
        { name: "GraphQL", icon: "graphql" },
        { name: "Socket.IO", icon: "socketio" },
      ],
    },
    {
      id: "ai-llm",
      label: "AI & LLM",
      items: [
        { name: "OpenAI API", icon: "openai" },
        { name: "LLM Integration", icon: "brain" },
        { name: "Prompt Engineering", icon: "sparkles" },
      ],
    },
    {
      id: "databases",
      label: "Database",
      items: [
        { name: "PostgreSQL", icon: "postgres" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Redis", icon: "redis" },
      ],
    },
    {
      id: "cloud",
      label: "Cloud & DevOps",
      items: [
        { name: "AWS (EC2 & S3)", icon: "aws" },
        { name: "Docker", icon: "docker" },
        { name: "GitHub Actions", icon: "github-actions" },
      ],
    },
    {
      id: "tools",
      label: "Tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
      ],
    },
  ],

  sections: [
    {
      heading: "experiences",
      entries: [
        {
          title: "Web Developer",
          organization: "Yudiz Solutions Ltd.",
          duration: "December 2024 — May 2026",
          location: "Ahmedabad, India",
          employmentType: "Full-time",
          description:
            "Built production React.js and Next.js applications with API integrations, real-time communication, and frontend performance improvements.",
          achievements: [
            "Built and maintained production React.js and Next.js features using SSR and ISR to improve page load times and SEO.",
            "Integrated GraphQL queries and mutations alongside Socket.IO events for responsive data sync and real-time updates.",
            "Optimized complex UI flows via code splitting, lazy loading, and memoization, cutting initial bundle size by 18% and reducing re-renders on high-interaction views.",
            "Partnered with product, backend, and QA teams across feature delivery, debugging, and release cycles to ship reliable production updates.",
          ],
          technologies: [
            "TypeScript",
            "JavaScript",
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "GraphQL",
            "Apollo Client/Server",
            "MongoDB",
            "Socket.IO",
          ],
        },
        {
          title: "Software Engineer",
          organization: "Optimized Solutions Ltd.",
          duration: "February 2023 — March 2024",
          location: "Ahmedabad, India",
          employmentType: "Full-time",
          description:
            "Developed responsive React.js interfaces, integrated APIs, and improved MongoDB performance across application features.",
          achievements: [
            "Built responsive React.js interfaces for internal and customer-facing applications, improving UI consistency and usability.",
            "Integrated REST APIs across application modules to enable reliable communication between frontend and backend services.",
            " Optimized MongoDB data retrieval using indexing and aggregation pipelines to improve query performance.",
            "Contributed to feature development, testing, and debugging throughout the software development lifecycle.",
          ],
          technologies: ["JavaScript", "React.js", "Node.js", "Express.js", "Tailwind CSS", "REST APIs", "MongoDB"],
        },
      ],
    },


    {
      heading: "education",
      entries: [
        {
          title: "Master of Science in Information Technology (MSc. IT)",
          organization:
            "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)",
        },
      ],
    },
  ],
};


