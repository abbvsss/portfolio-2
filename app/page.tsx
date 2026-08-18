import { About } from "@/components/About";
import { Achievement } from "@/components/Achievement";
import { CompetitiveProgramming } from "@/components/CompetitiveProgramming";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MLSection } from "@/components/MLSection";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Achievement />
        <Projects />
        <MLSection />
        <CompetitiveProgramming />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
