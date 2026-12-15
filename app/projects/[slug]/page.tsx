import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github } from "lucide-react";
import { projects } from "@/data/projects";
import WorkflowDiagram from "@/components/projects/WorkflowDiagram";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Garvil Shah`,
    description: project.overview,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen">
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-inkSoft hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back to projects
        </Link>

        <div className="flex items-center gap-2 text-xs font-mono text-accent mb-2">
          <span>{project.order}</span>
          <span className="text-inkSoft">·</span>
          <span>{project.category}</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">{project.title}</h1>

        <div className="mt-10 space-y-10 text-[16px] leading-relaxed">
          <Section title="Overview" text={project.overview} />
          <Section title="Problem" text={project.problem} />
          <Section title="Solution & Implementation" text={project.solution} />

          <div>
            <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-3">Architecture</h2>
            {project.diagram ? (
              <WorkflowDiagram steps={project.diagram} />
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-ink/30 bg-white p-5 text-sm text-inkSoft">
                TODO — no architecture diagram available yet.
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-3">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-white border-2 border-ink"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-3">Key Engineering Decisions</h2>
            <ul className="space-y-2">
              {project.decisions.map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-ink/90">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-3">Results</h2>
            <ul className="space-y-2">
              {project.results.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-ink/90">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.table && (
            <div>
              <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-3">{project.table.caption}</h2>
              <div className="overflow-x-auto rounded-2xl border-2 border-ink">
                <table className="w-full text-sm font-mono">
                  <thead>
                    <tr className="bg-white">
                      {project.table.headers.map((h) => (
                        <th key={h} className="text-left px-3 py-2 text-inkSoft font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {project.table.rows.map((row, ri) => (
                      <tr key={ri} className="border-t-2 border-ink">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-3 py-2 text-ink/85">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="hard-link inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-ink bg-ink text-white text-sm font-semibold"
          >
            <Github size={15} /> View Source Code
          </a>
        </div>
      </div>
    </main>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h2 className="text-xs uppercase tracking-wider text-inkSoft mb-2">{title}</h2>
      <p className="text-ink/85">{text}</p>
    </div>
  );
}
