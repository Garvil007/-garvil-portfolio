import Image from "next/image";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <header className="max-w-[1120px] mx-auto px-6 pt-8 pb-16 flex flex-wrap items-center gap-12">
      <div className="flex-1 min-w-[320px] basis-[480px] flex flex-col gap-6">
        <p
          className="m-0 text-xl font-semibold opacity-0 animate-rise"
          style={{ animationDelay: "0ms" }}
        >
          Hi, I&apos;m Garvil Shah 👋
        </p>
        <h1
          className="m-0 font-display font-extrabold leading-[1.05] tracking-tight opacity-0 animate-rise"
          style={{ fontSize: "clamp(48px, 6.4vw, 80px)", animationDelay: "100ms" }}
        >
          I turn models into <span className="text-accent">products.</span>
        </h1>
        <p
          className="m-0 max-w-[480px] text-xl leading-relaxed text-inkSoft opacity-0 animate-rise"
          style={{ animationDelay: "250ms" }}
        >
          AI/ML &amp; Data Engineer finishing an M.S. in CS at Illinois Tech. Looking for
          full-time roles from May 2027.
        </p>
        <div className="flex flex-wrap gap-3.5 opacity-0 animate-rise" style={{ animationDelay: "400ms" }}>
          <a
            href="#projects"
            className="hard-link inline-block px-[30px] py-[18px] rounded-2xl border-2 border-ink bg-ink text-white font-semibold"
          >
            See my projects ↓
          </a>
          <a
            href="/Garvil_Shah_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hard-link inline-block px-[30px] py-[18px] rounded-2xl border-2 border-ink bg-white text-ink font-semibold"
          >
            Resume
          </a>
        </div>
      </div>

      <div className="flex-1 min-w-[320px] basis-[440px] flex justify-center">
        <div
          className="relative w-[440px] max-w-full opacity-0 animate-pop"
          style={{ aspectRatio: "1/1", animationDelay: "200ms" }}
        >
          <svg viewBox="0 0 440 440" aria-hidden="true" className="absolute inset-0 w-full h-full">
            <path
              d="M30 90L220 220L410 70M20 320L220 220L400 360M220 15V220L120 420M30 90L20 320M410 70L400 360"
              stroke="#3552F2"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 14"
              className="animate-flow"
            />
            <g fill="#FFC53D" stroke="#101014" strokeWidth="2">
              <circle cx="30" cy="90" r="8" />
              <circle cx="410" cy="70" r="10" />
              <circle cx="20" cy="320" r="10" />
              <circle cx="400" cy="360" r="8" />
              <circle cx="220" cy="15" r="8" />
              <circle cx="120" cy="420" r="7" />
            </g>
          </svg>
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-accent animate-spin30" />
          <div className="absolute left-[20%] top-[20%] w-[60%] h-[60%] rounded-full overflow-hidden border-2 border-ink">
            <Image src="/me.png" alt={profile.name} fill sizes="300px" className="object-cover" priority />
          </div>
          <span
            className="absolute left-0 top-[30%] px-4 py-3 rounded-2xl bg-white border-2 border-ink shadow-hardSm text-sm font-semibold animate-float"
            style={{ animationDelay: "0s" }}
          >
            PyTorch
          </span>
          <span
            className="absolute right-0 top-[42%] px-4 py-3 rounded-2xl bg-lime border-2 border-ink shadow-hardSm text-sm font-semibold animate-float"
            style={{ animationDelay: "1s" }}
          >
            LangGraph
          </span>
          <span
            className="absolute left-[30%] bottom-[5%] px-4 py-3 rounded-2xl bg-peach border-2 border-ink shadow-hardSm text-sm font-semibold animate-float"
            style={{ animationDelay: "2s" }}
          >
            AWS
          </span>
        </div>
      </div>
    </header>
  );
}
