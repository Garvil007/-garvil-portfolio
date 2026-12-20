import Link from "next/link";
import { projects } from "@/data/projects";
import Reveal from "@/components/home/Reveal";

const FEATURED = [
  { id: "modelforge", tagline: "Shrink and convert ML models from one web app, running serverless on AWS.", emoji: "🗜️", bg: "bg-lime" },
  { id: "hfl-lora", tagline: "Train domain LLMs across departments without moving their private data.", emoji: "🔐", bg: "bg-lavender" },
  { id: "marketmind", tagline: "A team of four AI agents that writes investment research you can trace.", emoji: "📈", bg: "bg-peach" },
];

const SMALLER_STYLE: Record<string, { tagline: string; emoji: string; bg: string }> = {
  finops: {
    tagline: "Cost attribution for AI workloads, tagged down to the team, project, or agent that spent it.",
    emoji: "💸",
    bg: "bg-yellow",
  },
  "federated-rl": {
    tagline: "Five edge clients train locally and share only the policy, never the data.",
    emoji: "🔀",
    bg: "bg-lavenderSoft",
  },
  vaultpass: {
    tagline: "Post-quantum, zero-knowledge password storage — the server never sees plaintext.",
    emoji: "🛡️",
    bg: "bg-peach",
  },
  "llm-inference-opt": {
    tagline: "Benchmarks LLM inference configs on a 4GB GPU, and refuses to call noise an improvement.",
    emoji: "📊",
    bg: "bg-lime",
  },
};

const FEATURED_IDS = FEATURED.map((f) => f.id);
const smaller = projects.filter((p) => !FEATURED_IDS.includes(p.id));

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-ink text-white py-[88px] px-6">
      <div className="max-w-[1120px] mx-auto flex flex-col gap-6">
        <h2 className="m-0 mb-4 font-display font-extrabold text-4xl sm:text-5xl">Selected work</h2>

        {FEATURED.map((f, i) => {
          const project = projects.find((p) => p.id === f.id)!;
          return (
            <Reveal key={f.id} delay={i * 100}>
              <Link
                href={`/projects/${project.id}`}
                className={`group flex flex-wrap justify-between items-center gap-5 p-10 rounded-3xl ${f.bg} text-ink transition-transform hover:-translate-y-1`}
              >
                <div className="flex-1 min-w-[320px] basis-[420px]">
                  <h3 className="m-0 mb-3 font-display font-extrabold text-3xl sm:text-4xl">{project.title}</h3>
                  <p className="m-0 text-lg leading-relaxed">{f.tagline}</p>
                </div>
                <span aria-hidden="true" className="text-[88px] animate-float">
                  {f.emoji}
                </span>
              </Link>
            </Reveal>
          );
        })}

        <div className="grid sm:grid-cols-3 gap-5 mt-4">
          {smaller.map((p, i) => {
            const style = SMALLER_STYLE[p.id];
            return (
              <Reveal key={p.id} delay={i * 100}>
                <Link
                  href={`/projects/${p.id}`}
                  className={`flex flex-col h-full p-6 rounded-3xl ${style.bg} text-ink border-2 border-ink transition-transform hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="text-xs font-mono">{p.order} · {p.category}</div>
                    <span aria-hidden="true" className="text-3xl leading-none animate-float">
                      {style.emoji}
                    </span>
                  </div>
                  <h3 className="m-0 mb-2 font-display font-bold text-xl">{p.title}</h3>
                  <p className="m-0 text-sm leading-relaxed">{style.tagline}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
