import { useEffect } from "react";

import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AboutSection from "../components/sections/AboutSection";
import ContactSection from "../components/sections/ContactSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import ExploreSection from "../components/sections/ExploreSection";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import SkillsSection from "../components/sections/SkillsSection";

const Home = () => {
  useEffect(() => {
    document.title = "Athaullah Mustafa Madjid | Junior Software Engineer";
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ExploreSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
