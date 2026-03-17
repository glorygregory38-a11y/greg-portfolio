export type SocialLink = {
  label: string;
  href: string;
};

export type Capability = {
  title: string;
  description: string;
  points: string[];
};

export type Project = {
  slot: string;
  title: string;
  summary: string;
  outcome: string;
  stack: string[];
  links: SocialLink[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type StackGroup = {
  title: string;
  tools: string[];
};

export const siteContent = {
  name: "Okolie Glory",
  initials: "OG",
  role: "Full-Stack Developer",
  headline:
    "I build modern web experiences that are polished on the surface and dependable underneath.",
  subheadline:
    "I work across the frontend and backend to create responsive websites and web products that feel clean, intuitive, and production-ready.",
  intro:
    "I am Okolie Glory, a full-stack developer who enjoys turning ideas into useful digital products. I care about modern design, smooth user experience, and maintainable code that helps products feel both credible and easy to use.",
  availability: "Open to freelance, contract, and full-time opportunities",
  email: "glorygregory38@gmail.com",
  location: "Available for remote opportunities and collaborative product work",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/glorygregory38-a11y" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/glory-okolie-84257a3aa/",
    },
  ] satisfies SocialLink[],
  quickFacts: [
    {
      label: "Focus",
      value: "Business websites, landing pages, and modern product experiences",
    },
    {
      label: "Core stack",
      value: "Next.js, React.js, Tailwind CSS, TypeScript, and Node.js",
    },
    {
      label: "What I value",
      value: "Readable code, clean design, and reliable user experiences",
    },
  ],
  capabilities: [
    {
      title: "Product-Focused Frontend",
      description:
        "Interfaces that look sharp, load fast, and stay easy to use as the product grows.",
      points: [
        "Responsive layouts that feel deliberate on mobile and desktop",
        "Accessible UI patterns with strong visual hierarchy",
        "Clean component structure that is easy to extend later",
      ],
    },
    {
      title: "Full-Stack Delivery",
      description:
        "From polished client experiences to the APIs and logic behind them, I like owning features end to end.",
      points: [
        "Practical system design for real product constraints",
        "Data flows that stay readable and maintainable",
        "Shipping with reliability, not just speed",
      ],
    },
    {
      title: "Performance and Quality",
      description:
        "The details matter. I care about the last 20 percent that makes software feel trustworthy.",
      points: [
        "Thoughtful loading states and interaction polish",
        "Code organization that supports collaboration",
        "Testing, iteration, and refinement before handoff",
      ],
    },
  ] satisfies Capability[],
  projects: [
    {
      slot: "Featured Project",
      title: "Eloquent Exchange",
      summary:
        "A modern business website for a financial exchange brand, designed to present the company with clarity, trust, and a polished visual identity.",
      outcome:
        "The build focused on creating a strong first impression, organizing business information clearly, and delivering a responsive experience that feels credible across devices.",
      stack: ["Next.js", "Tailwind CSS", "TypeScript"],
      links: [
        {
          label: "Live Preview",
          href: "https://www.eloquent-exchange.com/",
        },
      ],
    },
    {
      slot: "Featured Project",
      title: "Fitness Space",
      summary:
        "A modern landing page for the Fitness Space application, built to introduce the product with an energetic visual style and a clear content flow.",
      outcome:
        "This project emphasized visual polish, a mobile-friendly structure, and a presentation style that fits the health and fitness space while staying easy to navigate.",
      stack: ["React.js", "Node.js"],
      links: [
        {
          label: "Live Preview",
          href: "https://fitness-space-ng.netlify.app/",
        },
      ],
    },
  ] satisfies Project[],
  process: [
    {
      step: "01",
      title: "Understand the problem first",
      description:
        "I like to get clear on the users, the friction, and the job the feature actually needs to do before touching implementation.",
    },
    {
      step: "02",
      title: "Build with structure and momentum",
      description:
        "Once the direction is clear, I move quickly while keeping the codebase readable, scalable, and easy to collaborate in.",
    },
    {
      step: "03",
      title: "Refine until it feels ready",
      description:
        "The final pass matters: responsiveness, edge cases, content rhythm, loading behavior, and the little details that shape trust.",
    },
  ] satisfies ProcessStep[],
  stackGroups: [
    {
      title: "Frontend",
      tools: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Responsive UI",
      ],
    },
    {
      title: "Backend",
      tools: ["Node.js", "REST APIs", "Server logic", "Data handling", "App flows"],
    },
    {
      title: "Workflow",
      tools: ["Git", "Performance", "Deployment", "UI polish", "Iteration"],
    },
  ] satisfies StackGroup[],
  contactTitle: "Let us build something thoughtful together.",
  contactCopy:
    "I enjoy building modern digital experiences for brands and products that need both strong presentation and dependable implementation. If you have an idea, a redesign, or a web product to ship, I would love to hear about it.",
};
