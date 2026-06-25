import { useEffect, useRef } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StorySection } from "@/components/sections/StorySection";
import { TrackRecordSection } from "@/components/sections/TrackRecordSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContentSection } from "@/components/sections/ContentSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { GridBackground } from "@/components/effects/GridBackground";

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = containerRef.current?.querySelectorAll("section");
    sections?.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <GridBackground />
      
      <div className="relative z-10">
        <HeroSection />
        <MissionSection />
        <ProjectsSection />
        <StorySection />
        <TrackRecordSection />
        <SkillsSection />
        <ContentSection />
        <ContactSection />
      </div>
    </div>
  );
};

export default Index;
