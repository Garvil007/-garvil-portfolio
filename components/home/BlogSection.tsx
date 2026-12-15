import { posts } from "@/data/blog";
import Reveal from "@/components/home/Reveal";

export default function BlogSection() {
  return (
    <section id="blog" className="max-w-[1120px] mx-auto px-6 py-20">
      <h2 className="m-0 mb-8 font-display font-extrabold text-4xl sm:text-5xl">Blog</h2>
      <div className="flex flex-col gap-5">
        {posts.map((post, i) => (
          <Reveal key={post.url} delay={i * 80}>
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="hard-link block p-7 rounded-3xl bg-white border-2 border-ink"
            >
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-paper border-2 border-ink">
                {post.platform}
              </span>
              <h3 className="m-0 mt-3 mb-2 font-display font-bold text-xl">{post.title}</h3>
              <p className="m-0 text-inkSoft leading-relaxed">{post.description}</p>
              <span className="inline-block mt-3 text-sm font-semibold text-accent">Read Article →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
