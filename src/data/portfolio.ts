/**
 * Portfolio content – update links and copy here without touching UI components.
 */

export interface HeroData {
  name: string;
  degree: string;
}

export interface SummaryData {
  bio: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  link: string;
  tags: string[];
}

export interface EducationData {
  institution: string;
  degree: string;
  cgpa: string;
}

export interface SkillsData {
  items: string[];
}

export interface ContactData {
  email: string;
  phone: string;
  linkedin: string;
}

export const hero: HeroData = {
  name: "Aditya Sharath",
  degree: "B.Tech in AI & Data Science",
};

export const summary: SummaryData = {
  bio: "Creative developer focused on AI, data science, and clean interfaces. I build tools and experiences that sit at the intersection of data and design. This section is a placeholder for your professional bio—replace with your own story, focus areas, and what you're looking for next.",
};

export const experience: ExperienceEntry[] = [
  {
    id: "1",
    role: "Full Stack Developer Intern",
    company: "Burj Tech Consultancy",
    period: "Dec 2025 – Present",
    description: "Description to be added.",
  },
  {
    id: "2",
    role: "AIML Intern",
    company: "Rasa.AI Labs",
    period: "June 2025 – July 2025",
    description: "Description to be added.",
  },
];

export const projects: ProjectEntry[] = [
  {
    id: "1",
    title: "ML/LLM based Document Summarizer & Fraud Detection",
    description: "Description to be added.",
    link: "https://github.com",
    tags: ["Python", "JavaScript", "API", "Transformers", "Hugging Face"],
  },
  {
    id: "2",
    title: "Sentiment Analysis using LSTM",
    description: "Leveraged LSTM deep learning to rank IPL players by analyzing sequential patterns in performance metrics and fan sentiment, resulting in a dynamic rating of player impact.",
    link: "https://github.com",
    tags: ["Python", "ML", "LSTM", "IPL Player dataset"],
  },
  {
    id: "3",
    title: "Project Three",
    description: "Keep the 2x2 grid filled with your best work.",
    link: "https://github.com",
    tags: ["Data", "API"],
  },
  {
    id: "4",
    title: "Project Four",
    description: "Fourth project for the grid layout.",
    link: "https://github.com",
    tags: ["Full-stack"],
  },
];

export const education: EducationData = {
  institution: "Sriram Engineering College",
  degree: "B.Tech in AI & Data Science",
  cgpa: "8.00",
};

export const skills: SkillsData = {
  items: [
    "Python",
    "SQL",
    "JavaScript",
    "Pandas",
    "React",
    "Figma",
    "Git",
    "Power BI",
    "MySQL Workbench",
    "Affinity",
  ],
};

export const contact: ContactData = {
  email: "your.email@example.com",
  phone: "+91 XXXXX XXXXX",
  linkedin: "https://linkedin.com/in/yourprofile",
};
