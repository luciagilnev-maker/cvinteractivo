"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { EducationSection } from "@/components/EducationSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AssistantSection } from "@/components/AssistantSection";

export default function Home() {
  const handleOpenAssistant = () => {
    const el = document.getElementById("asistente");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onOpenAssistant={handleOpenAssistant} />
      <main>
        <HeroSection onOpenAssistant={handleOpenAssistant} />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AssistantSection />
      </main>
    </div>
  );
}
