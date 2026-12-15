import { experience } from "@/data/experience";
import Reveal from "@/components/home/Reveal";

export default function ExperienceSection() {
  return (
    <section id="experience" className="max-w-[1120px] mx-auto px-6 pb-[88px] flex flex-wrap gap-6">
      <h2 className="m-0 basis-full font-display font-extrabold text-4xl sm:text-5xl">Experience</h2>
      {experience.map((role, i) => (
        <Reveal key={role.company} delay={i * 100} className="flex-1 min-w-[320px] basis-[400px]">
          <div className="h-full p-8 rounded-3xl bg-white border-2 border-ink">
            <h3 className="m-0 mb-1.5 text-[22px] font-semibold">{role.company}</h3>
            <p className="m-0 mb-4 font-semibold text-linkBlue">
              {role.title} · {role.period}
            </p>
            <ul className="m-0 pl-5 list-disc marker:text-accent flex flex-col gap-2.5 leading-relaxed text-inkSoft">
              {role.bullets.map((b, bi) => (
                <li key={bi}>{b}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
