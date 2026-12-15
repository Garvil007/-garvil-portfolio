import { profile } from "@/data/profile";

export default function Nav() {
  return (
    <nav className="max-w-[1120px] mx-auto px-6 py-6 flex flex-wrap justify-end items-center gap-4">
      <a
        href={`mailto:${profile.email}`}
        className="hard-link inline-block px-[22px] py-[13px] rounded-full border-2 border-ink font-semibold"
      >
        Hire me
      </a>
    </nav>
  );
}
