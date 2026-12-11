import { MotionConfig } from "framer-motion";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SideIndex } from "@/components/SideIndex";
import { Stats } from "@/components/Stats";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { useSmoothScroll } from "@/lib/scroll";

export default function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        {/* Split layout: sticky index on the left, content on the right */}
        <div className="mx-auto max-w-page px-6 md:px-10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <aside className="hidden lg:block">
            <SideIndex />
          </aside>
          <div>
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
