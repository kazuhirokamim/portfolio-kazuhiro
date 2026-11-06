import { Header } from "@/components/Header";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { DraggableSkills } from "@/components/DraggableSkills";
import { FeaturedWork } from "@/components/FeaturedWork";
import { ProjectsTimeline } from "@/components/ProjectsTimeline";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="relative flex flex-col">
        <HeroSection />
        <AboutSection />
        <DraggableSkills />
        <FeaturedWork />
        <ProjectsTimeline />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
