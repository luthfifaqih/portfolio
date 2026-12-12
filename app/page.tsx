import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { Skills } from "@/components/skills";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <a href="#konten" className="button button-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Lewati ke konten
      </a>
      <Header />
      <main id="konten" tabIndex={-1} className="mx-auto max-w-[78rem] px-4 outline-none sm:px-6">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto max-w-[78rem] px-4 py-8 text-sm text-soft sm:px-6">
        <p>&copy; {profile.name}</p>
      </footer>
      <RevealOnScroll />
    </>
  );
}
