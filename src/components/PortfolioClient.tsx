"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import CTASection from "@/components/CTASection";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";

export default function PortfolioClient() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <Navbar onContactClick={() => setContactOpen(true)} />
      <main className="flex-grow">
        <HeroSection onContactClick={() => setContactOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CTASection onContactClick={() => setContactOpen(true)} />
      </main>
      <Footer />
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
