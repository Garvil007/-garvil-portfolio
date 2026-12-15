import { skillGroups } from "@/data/skills";
import Reveal from "@/components/home/Reveal";

export default function SkillsSection() {
  return (
    <section id="skills" className="max-w-[1120px] mx-auto px-6 py-20">
      <h2 className="m-0 mb-8 font-display font-extrabold text-4xl sm:text-5xl">Skills</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {skillGroups.map((g, i) => (
          <Reveal key={g.group} delay={i * 60} className="p-6 rounded-3xl bg-white border-2 border-ink">
            <h3 className="m-0 mb-3 font-display font-bold text-accent">{g.group}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="text-sm font-mono px-3 py-1.5 rounded-lg bg-paper border-2 border-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
