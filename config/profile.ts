// Centralized content & links for the portfolio.
// Edit this file to update copy, social links, and project URLs —
// components read from here rather than hardcoding content.

export const profile = {
  name: "Abbos Abdusattorov",
  initials: "AA",
  role: "Computer Science Student",
  focusAreas: ["AI/ML", "Algorithms", "Competitive Programming", "Software Engineering"],
  location: "", // optional, left blank intentionally
  heroDescription:
    "Computer Science student focused on machine learning, artificial intelligence, algorithms, and building practical software.",
  aboutParagraphs: [
    "I'm a Computer Science student with a focus on artificial intelligence, machine learning, algorithms, and competitive programming — alongside practical software engineering.",
    "Solving problems competitively has shaped how I work: breaking a problem down, reasoning about complexity, and building toward a correct, efficient solution before writing a line of production code.",
  ],
} as const;

export type Achievement = {
  id: string;
  category: string;
  programShort: string;
  program: string;
  eyebrow: string;
  numeralPrefix?: string;
  numeral: string;
  numeralSuffix?: string;
  result: string;
  description: string;
};

// Ordered by visual hierarchy: AI/ML first, then algorithms / competitive programming.
export const achievements: Achievement[] = [
  {
    id: "ioai",
    category: "AI / Machine Learning",
    programShort: "IOAI",
    program: "International Olympiad in Artificial Intelligence",
    eyebrow: "National Selection",
    numeralPrefix: "Top",
    numeral: "15",
    result: "Top 15",
    description:
      "Placed in the top 15 nationally during the selection process for the International Olympiad in Artificial Intelligence — a competition stage focused on applied machine learning and AI problem-solving.",
  },
  {
    id: "ioi",
    category: "Algorithms / Competitive Programming",
    programShort: "IOI",
    program: "International Olympiad in Informatics",
    eyebrow: "National Selection",
    numeralPrefix: "Top",
    numeral: "15",
    result: "Top 15",
    description:
      "Placed in the top 15 nationally during the selection process for the International Olympiad in Informatics — the leading global olympiad in algorithmic problem-solving.",
  },
  {
    id: "leetcode",
    category: "Algorithms / Competitive Programming",
    programShort: "LeetCode",
    program: "LeetCode",
    eyebrow: "Top 4% of users",
    numeral: "1900+",
    numeralSuffix: "Rating",
    result: "1900+ Rating",
    description:
      "Rated 1900+ on LeetCode, placing in the top 4% of users through consistent algorithmic problem solving.",
  },
];

// Flagship achievement — the one most directly tied to AI/ML, referenced by
// the Hero badge and the AI/ML section so those stay unchanged.
export const achievement = achievements[0];

export type SocialLinks = {
  github: string;
  linkedin: string;
  email: string;
};

// TODO: replace placeholders with real links before publishing.
export const social: SocialLinks = {
  github: "https://github.com/abbvsss",
  linkedin: "https://www.linkedin.com/in/abbos-abdusattorov-3811063b4",
  email: "a-abdusattorov@outlook.com",
};

export type CompetitiveProfiles = {
  codeforces: string;
  leetcode: string;
  atcoder: string;
};

// TODO: replace with real profile URLs.
export const competitiveProfiles: CompetitiveProfiles = {
  codeforces: "https://codeforces.com/profile/abbos_abdusattorov",
  leetcode: "https://leetcode.com/u/coder-oo/",
  atcoder: "https://atcoder.jp/users/abbvsss",
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  emphasis: string[];
  stack: string[];
  links: {
    github?: string; // omit if there is no public repo
    demo?: string; // omit if there is no live demo
    live?: string
  };
};

// TODO: replace "#" github/demo placeholders with real repo/demo URLs.
export const projects: Project[] = [
  {
    slug: "hisobjon",
    name: "Hisobjon",
    description:
      "Educational platform focused on interactive learning and programming challenges.",
    emphasis: [
      "Full-stack development",
      "Backend architecture",
      "Performance optimization",
      "Educational technology",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Redis", "Docker"],
    links: { live: "https://hisobjon.uz" },
  }
];

export const mlSkills = ["Python", "NumPy", "Pandas", "Machine Learning", "Data Analysis", "Mathematical Problem Solving"] as const;

export const cpTopics = [
  "Algorithms",
  "Data Structures",
  "Dynamic Programming",
  "Graph Algorithms",
  "Greedy Algorithms",
  "Binary Search",
  "Number Theory",
  "Optimization",
] as const;

export type SkillCategory = {
  name: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  { name: "Languages", items: ["C++", "Python", "TypeScript", "JavaScript"] },
  { name: "AI / Data", items: ["NumPy", "Pandas", "Machine Learning", "Data Analysis"] },
  { name: "Frontend", items: ["React", "TypeScript", "Flutter"] },
  { name: "Backend", items: ["FastAPI", "ExpressJS", "PostgreSQL", "Redis", "REST APIs"] },
  { name: "Infrastructure", items: ["Docker", "Nginx", "Git"] },
];

export type EducationEntry = {
  institution: string;
  degree?: string;
  period: string;
};

// Ordered chronologically.
export const education: EducationEntry[] = [
  {
    institution: "TUIT Academic Lyceum",
    period: "2024 — 2026",
  },
  {
    institution: "Tashkent State University of Economics",
    degree: "Bachelor's Degree in International Economics and Foreign Relations",
    period: "2026 — 2030",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievement" },
] as const;

export const siteConfig = {
  title: "Abbos Abdusattorov — AI/ML & Computer Science",
  description:
    "Computer Science student focused on AI/ML, algorithms, competitive programming, and software engineering.",
  url: "https://abbvsss.space", // TODO: replace with real deployed domain
} as const;
