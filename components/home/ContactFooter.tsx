import { profile } from "@/data/profile";

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="bg-accent text-white py-24 px-6 flex flex-col items-center gap-7 text-center"
    >
      <h2 className="m-0 font-display font-extrabold text-4xl sm:text-5xl">Got a role in mind?</h2>
      <div className="flex flex-wrap justify-center gap-3.5">
        <a
          href={`mailto:${profile.email}`}
          className="hard-link inline-block px-[30px] py-[18px] rounded-2xl bg-white text-ink font-semibold"
        >
          Email me
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hard-link inline-block px-[30px] py-[18px] rounded-2xl bg-ink text-white font-semibold"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="hard-link inline-block px-[30px] py-[18px] rounded-2xl bg-ink text-white font-semibold"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
