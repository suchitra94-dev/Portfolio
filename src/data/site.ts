export const site = {
  name: "Suchitra Pattanayak",
  title: "Senior React Developer",
  tagline:
    "Senior React Developer | Frontend Engineer specializing in React, TypeScript, scalable architecture and performance optimization.",
  location: "Hyderabad, India",
  email: "suchi011997@gmail.com",
  linkedin: "https://www.linkedin.com/in/suchitra-pattanayak-1b16911b7",
  github: "https://github.com/suchitra94-dev",
};

export const about = [
  "I build React and TypeScript front ends for large products: typed, reusable components, data layers that stay fast, and pages that work with a keyboard.",
  "I like working with designers and backend engineers early, reviewing code carefully, and helping other developers get better at it. I use AI coding tools to move faster, and I read everything they write before it ships.",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Building interfaces",
    items: [
      "React (Hooks, Context API)",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5, CSS3, SASS",
      "Responsive design",
      "Accessibility (WCAG)",
    ],
  },
  {
    group: "Data and state",
    items: ["GraphQL", "Apollo Client", "Redux", "REST APIs"],
  },
  {
    group: "Speed",
    items: [
      "Code splitting",
      "Lazy loading",
      "Memoization",
      "Bundle optimization",
      "Canvas",
    ],
  },
  {
    group: "Ways of working",
    items: [
      "Git and GitHub",
      "Code reviews",
      "Agile and Scrum",
      "Figma",
      "GitHub Copilot",
      "Azure DevOps",
    ],
  },
];

// status: "live" shows a link; "building" and "planned" show text only.
// Flip a project to "live" and add its url when the repo is finished.
export type Project = {
  name: string;
  summary: string;
  stack: string[];
  status: "live" | "building" | "planned";
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Portfolio",
    summary:
      "This site. A fast, keyboard-friendly page with motion that respects reduced-motion settings.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "live",
    url: "https://github.com/suchitra94-dev/Portfolio",
  },
  {
    name: "Task board",
    summary:
      "A drag-and-drop board with optimistic updates, cache policies, pagination and clear error handling.",
    stack: ["Next.js", "Apollo Client", "GraphQL"],
    status: "planned",
  },
  {
    name: "Movie watchlist",
    summary:
      "Browse popular movies, filter by genre and keep a watchlist, rebuilt with typed data fetching and tests.",
    stack: ["React", "TypeScript", "React Query"],
    status: "live",
    url: "https://github.com/suchitra94-dev/movie-watchlist",
  },
  {
    name: "Accessible UI kit",
    summary:
      "Modal, combobox, tabs, table and toast components with full keyboard support, documented in Storybook.",
    stack: ["React", "TypeScript", "Storybook"],
    status: "planned",
  },
  {
    name: "Performance dashboard",
    summary:
      "Canvas charts and a 100,000-row virtualized table, with Lighthouse results before and after each fix.",
    stack: ["React", "Canvas", "Web Workers"],
    status: "planned",
  },
  {
    name: "Machine-coding kit",
    summary:
      "Autocomplete, infinite scroll, nested comments and other interview classics, each with tests and notes.",
    stack: ["React", "TypeScript", "Vitest"],
    status: "planned",
  },
];

export const career: { role: string; org: string; period: string; note: string }[] = [
  {
    role: "Senior Associate Consultant",
    org: "Infosys",
    period: "Nov 2024 to present",
    note: "React, TypeScript and GraphQL on a product team, plus code reviews and mentoring.",
  },
  {
    role: "Frontend Developer",
    org: "Tata Consultancy Services",
    period: "May 2021 to Oct 2024",
    note: "Responsive React interfaces, data visualisation with Canvas, and mentoring junior developers.",
  },
  {
    role: "UI Developer",
    org: "Tata Consultancy Services",
    period: "Nov 2020 to Apr 2021",
    note: "Responsive HTML email templates for marketing campaigns.",
  },
];

export const learning = [
  "Generative AI, Google",
  "React JS Professional",
  "B.Tech, Electronics and Telecommunication Engineering, C V Raman Global University",
];
