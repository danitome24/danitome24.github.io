import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects",
  description: "Side projects I have built.",
};

export default function Projects() {
  return (
    <section className="space-y-8">
      <h1 className="text-xl md:text-4xl font-bold tracking-tight">
        Projects
      </h1>

      <div className="space-y-10">
        {projects.map((project) => (
          <article key={project.name} className="space-y-2">
            <div className="flex items-baseline gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {project.name}
              </h2>
              <span className="text-sm text-neutral-600 dark:text-neutral-400 tabular-nums">
                {project.year}
              </span>
            </div>

            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {project.description}
            </p>

            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs px-2 py-0.5 rounded-full border border-neutral-300 text-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex gap-4 text-sm">
              {project.links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="underline text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition"
                  >
                    {link.label}
                    {external && (
                      <>
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
