import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProductsPreview from "@/components/ProductsPreview";
import PlansSection from "@/components/PlansSection";
import ProjectsPreview from "@/components/ProjectsPreview";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <div className="grain-overlay" />
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProductsPreview />
      <PlansSection />
      <ProjectsPreview />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Index;
