export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Job {
  company: string;
  role: string;
  /** Employment type as written on the resume, e.g. "Remote · Part Time". */
  type: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface Project {
  name: string;
  company: string;
  description: string;
  tech: string[];
}

export interface PortfolioItem {
  name: string;
  url: string;
  domain: string;
  image: string;
}

export interface Resume {
  portfolio: PortfolioItem[];
  name: string;
  firstName: string;
  initials: string;
  title: string;
  location: string;
  email: string;
  github: string;
  siteDescription: string;
  heroHeadline: [string, string];
  heroSubline: string;
  summary: string;
  aboutHeading: string;
  facts: { value: string; label: string }[];
  competencies: string[];
  skillGroups: SkillGroup[];
  jobs: Job[];
  projects: Project[];
  education: { degree: string; school: string; years: string };
  copyrightYear: number;
}

export const resume: Resume = {
  name: "Kevin Rey Tabada",
  firstName: "Kevin",
  initials: "KT",
  title: "AI-Assisted Full Stack Developer",
  location: "Compostela, Cebu, Philippines",
  email: "reytabs1993@gmail.com",
  github: "https://github.com/reytabs",
  siteDescription:
    "Portfolio of Kevin Rey Tabada, an AI-Assisted Full Stack Developer and full stack PHP developer with 10 years of experience in Laravel, Vue.js, React and mobile & TV apps.",
  heroHeadline: ["Hi, I'm Kevin.", "I build full stack apps."],
  heroSubline:
    "I turn complex ideas into fast, reliable products — 10 years of building scalable software that solves real business problems, now supercharged with AI.",
  summary:
    "Well-qualified full stack developer familiar with a wide range of programming utilities and languages. Knowledgeable of backend and frontend development requirements. Handles any part of the process with ease. Collaborative team player with excellent technical abilities offering 10 years of related experience. Uses AI-assisted tools as part of the development workflow.",
  aboutHeading: "Backend to frontend, handled with ease.",
  facts: [
    { value: "10 years", label: "of related experience" },
    { value: "6 teams", label: "remote full-time and part-time roles since 2015" },
  ],
  competencies: [
    "Code structure & architecture",
    "Web performance optimization",
    "Front-end & back-end web development",
    "Debugging and troubleshooting",
    "Code review",
  ],
  skillGroups: [
    {
      title: "Backend",
      skills: ["PHP", "Laravel Framework", "Laravel Lumen", "Node.js via NestJS", "API Integration", "MySQL", "PostgreSQL"],
    },
    {
      title: "Frontend",
      skills: ["JavaScript", "TypeScript", "Vue.js", "React.js via Next.js", "jQuery", "HTML", "CSS (Bootstrap & Tailwind CSS)", "WordPress"],
    },
    {
      title: "Mobile & TV",
      skills: ["React Native", "Apache Cordova", "Amazon Fire TV", "Roku TV", "Apple TV", "Publishing apps (Google Play & App Store)"],
    },
    { title: "Workflow", skills: ["GitHub / GitLab / Bitbucket", "Agile (Jira Kanban)", "Trello", "Wrike", "CI/CD Pipelines", "Docker", "Kubernetes"] },
    { title: "AI", skills: ["AI Agents & Workflows", "LLMs"] },
  ],
  jobs: [
    {
      company: "ProSpark Pte Ltd.",
      role: "Full Stack PHP Developer",
      type: "Remote · Full Time",
      start: "2018",
      end: "Present",
      highlights: [
        "Developed a Learning Management System using Laravel, jQuery, JavaScript, CSS, HTML and Vue.js.",
        "Developed a Booking Management System using Laravel, jQuery, JavaScript, CSS, HTML and Vue.js.",
        "MySQL and PostgreSQL for database management.",
        "Collaborated on all stages of the systems development lifecycle, from requirement gathering to production releases.",
        "Participated in software field testing, debugging and troubleshooting; acted as code reviewer.",
        "Helped develop divisional standards for technology use.",
        "Work within an Agile development process",
        "Used AI coding assistants and agentic tools to speed up delivery, write tests, debug issues, and refactor code.",
        "Managed code in Git and set up CI/CD pipelines that automatically build, test, and deploy applications on every repository update.",
      ],
    },
    {
      company: "Lifestream Networks",
      role: "Web Developer / TV Developer",
      type: "Remote · Part Time",
      start: "2021",
      end: "2022",
      highlights: [
        "Developed a social media application with Laravel, PHP, jQuery, JavaScript, CSS, HTML and Vue.js.",
        "Developed and implemented TV applications for Amazon Fire TV, Apple TV, Roku TV and Smart TV.",
        "Developed mobile applications and published them on Google Play and the App Store.",
        "Engineered the social media application's back end with Laravel and PHP, using MySQL for database management and ensuring reliable data handling.",
        "Crafted responsive, interactive front-end interfaces with Vue.js, jQuery, JavaScript, HTML and CSS, focusing on a consistent user experience across web browsers.",
        "Delivered applications across web, TV and mobile platforms, applying a shared Laravel, PHP and JavaScript foundation to keep features consistent from implementation through release.",
        "Handled mobile application releases through to publication on Google Play and the App Store, focusing on store readiness and a smooth release process.",
      ],
    },
    {
      company: "Kalypsotech",
      role: "Web Developer",
      type: "Remote · Part Time",
      start: "2019",
      end: "2020",
      highlights: [
        "Developed a bidding site using Laravel, jQuery, JavaScript, HTML and CSS.",
        "Deployed tested code to the production server.",
        "Optimized web applications for speed, scalability and security.",
        "Built and maintained web applications following provided specifications, focusing on clean, maintainable Laravel code and reliable functionality.",
        "Developed responsive front-end interfaces for the bidding site with jQuery, JavaScript, HTML and CSS, ensuring a smooth experience across devices.",
        "Debugged and resolved issues during development, focusing on code quality and stability ahead of each production release.",
        "Reviewed and refined application code for speed, scalability and security, supporting long-term maintainability of the web applications.",
      ],
    },
    {
      company: "1ISA Digital",
      role: "Software Engineer",
      type: "Remote · Part Time",
      start: "2017",
      end: "2019",
      highlights: [
        "Built a voucher application and corporate website with PHP Laravel, HTML, CSS and JavaScript.",
        "Optimized web applications for speed, scalability and security.",
        "Worked closely with the project manager from planning to deployment.",
        "Designed and engineered multiple banking microsites, focusing on secure data handling, responsive design, and integration with financial service APIs.",
        "Developed and deployed complete Gift and Voucher online platforms, managing the end-to-end lifecycle from conceptual design and database architecture to final production launch.",
        "Created scalable Voucher Verification Systems leveraging PHP/Laravel, ensuring rapid and accurate validation across various merchant touchpoints to prevent fraud and maintain operational integrity.",
        "Provided consulting expertise on data modeling and API design for client projects, ensuring long-term maintainability and high performance for both public-facing and internal tools.",
      ],
    },
    {
      company: "Ixbase Incorporated",
      role: "Software Engineer",
      type: "",
      start: "2017",
      end: "2018",
      highlights: [
        "Developed an ERP application with a Vue.js front end and a Laravel back-end API, connecting the user interface to back-end services.",
        "Integrated third-party tool APIs and components, ensuring external services worked smoothly within the ERP system.",
        "Built robust, scalable, modular and API-centric infrastructures, supporting maintainable and extensible application architecture.",
        "Analyzed proposed technical solutions based on customer requirements, focusing on approaches that fit each customer's needs.",
      ],
    },
    {
      company: "Creative Logik",
      role: "Web Developer",
      type: "",
      start: "2015",
      end: "2016",
      highlights: [
        "Coded websites with HTML, CSS, JavaScript and jQuery on the front end and Laravel on the back end, covering both client-side and server-side development.",
        "Planned website development from the start, converting mockups into a usable web presence with HTML, JavaScript, AJAX and JSON.",
        "Provided front-end website development using WordPress and other editing software, building and updating website pages.",
        "Oversaw technical issues and troubleshooting requests, resolving user problems to keep websites running smoothly.",
      ],
    },
  ],
  projects: [
    { name: "Learning Management System", company: "ProSpark Pte Ltd.", tech: ["Laravel", "Vue.js", "jQuery", "MySQL / PostgreSQL"], description: "Full LMS application, from requirements through production releases." },
    { name: "Booking Management System", company: "ProSpark Pte Ltd.", tech: ["Laravel", "Vue.js", "jQuery", "PostgreSQL"], description: "Booking platform built on the same Laravel and Vue.js stack." },
    { name: "TV & Mobile Apps", company: "Lifestream Networks", tech: ["Fire TV", "Roku", "Apple TV", "Smart TV"], description: "TV apps plus mobile apps published on Google Play and the App Store." },
    { name: "Social Media Application", company: "Lifestream Networks", tech: ["Laravel", "PHP", "Vue.js", "MySQL"], description: "Social application built with Laravel, PHP and Vue.js." },
    { name: "ERP Application", company: "Ixbase Incorporated", tech: ["Vue.js", "Laravel API"], description: "Vue.js front end over a Laravel API with third-party integrations." },
    { name: "Voucher App & Corporate Website", company: "1ISA Digital", tech: ["Laravel", "HTML/CSS", "JavaScript"], description: "Voucher application and corporate website, planning through deployment." },
    { name: "Bidding Site", company: "Kalypsotech", tech: ["Laravel", "jQuery"], description: "Bidding website, deployed to production." },
    { name: "WordPress Website", company: "Creative Logik", tech: ["WordPress", "HTML/CSS", "JavaScript"], description: "Front-end WordPress website development, converting mockups into a working web presence." },
  ],
  education: {
    degree: "Bachelor of Science in Information Technology",
    school: "University of San Jose Recoletos",
    years: "2011 – 2015",
  },
  portfolio: [
    { name: "ProSpark", url: "https://prospark.global/", domain: "prospark.global", image: "/portfolio/prospark.webp" },
    { name: "ProSpark Demo", url: "https://demos2.prospark.global/", domain: "demos2.prospark.global", image: "/portfolio/demos2-prospark.webp" },
    { name: "Bank Sampoerna Digi Learning", url: "https://appdigilearningbss.com/", domain: "appdigilearningbss.com", image: "/portfolio/appdigilearningbss.webp" },
    { name: "Sahabat Digi Learning", url: "https://appdigilearningsahabat.com/", domain: "appdigilearningsahabat.com", image: "/portfolio/appdigilearningsahabat.webp" },
    { name: "SLGFI SPEED", url: "https://www.speedslgfiph.com/", domain: "speedslgfiph.com", image: "/portfolio/speedslgfiph.webp" },
    { name: "Carrie Academy", url: "https://cai-trainings.com/", domain: "cai-trainings.com", image: "/portfolio/cai-trainings.webp" },
    { name: "Talentvis", url: "https://talentvis.prospark.global/", domain: "talentvis.prospark.global", image: "/portfolio/talentvis-prospark.webp" },
    { name: "Telecentre LMS", url: "https://telecentre-lms.com/", domain: "telecentre-lms.com", image: "/portfolio/telecentre-lms.webp" },
    { name: "VPN Asia", url: "https://www.vpn.asia/", domain: "vpn.asia", image: "/portfolio/vpn-asia.webp" },
    { name: "Webfitters Client Portal", url: "https://portal.webfitters.com/", domain: "portal.webfitters.com", image: "/portfolio/portal-webfitters.webp" },
    { name: "Van Slumber", url: "https://vanslumber.com/", domain: "vanslumber.com", image: "/portfolio/vanslumber.webp" },
    { name: "Pahibalo", url: "https://pahibalo.vercel.app/", domain: "pahibalo.vercel.app", image: "/portfolio/pahibalo.webp" },
    { name: "LendSync", url: "https://lendsync-web.vercel.app/", domain: "lendsync-web.vercel.app", image: "/portfolio/lendsync-web.webp" },
  ],
  copyrightYear: 2026,
};
