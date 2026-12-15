export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  year: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    name: "Leash",
    year: "2026",
    description:
      "Workflow for coding agents (Claude Code, Codex and GitHub Copilot). You decide what to build and review it; the agent plans, codes and opens the PR, while hooks, tests and CI decide when the work is actually done. One issue, one session, one PR.",
    stack: ["Claude Code", "Codex", "GitHub Copilot", "Shell"],
    links: [
      { label: "GitHub", href: "https://github.com/danitome24/leash" },
      {
        label: "Blog series",
        href: "/blog/leash-el-problema-no-es-el-agente-es-su-puesto-de-trabajo",
      },
    ],
  },
  {
    name: "Testigo",
    year: "2026",
    description:
      "Static site that generates printable seed phrase recovery documents for your heirs. Everything runs in the browser: no backend, no cookies, no analytics.",
    stack: ["Astro", "Tailwind CSS", "TypeScript"],
    links: [
      { label: "Website", href: "https://testigo-xyz.vercel.app" },
      { label: "GitHub", href: "https://github.com/danitome24/testigo.xyz" },
    ],
  },
  {
    name: "CabalgatApp",
    year: "2020",
    description:
      "Web app to organise the gifts for a Three Kings parade. Volunteers register each gift by street, streets are grouped into routes, and at the end of the campaign it exports per-route listings and keeps the history of past years.",
    stack: ["Laravel", "Angular", "MySQL", "Docker"],
    links: [],
  },
];
