import React from "react";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { WritingSection } from "@/components/sections/WritingSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <WritingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
