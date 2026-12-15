import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import SkillsTicker from "@/components/home/SkillsTicker";
import Pipeline from "@/components/home/Pipeline";
import ExperienceSection from "@/components/home/ExperienceSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import SkillsSection from "@/components/home/SkillsSection";
import BlogSection from "@/components/home/BlogSection";
import ContactFooter from "@/components/home/ContactFooter";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <SkillsTicker />
      <Pipeline />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <BlogSection />
      <ContactFooter />
    </main>
  );
}
