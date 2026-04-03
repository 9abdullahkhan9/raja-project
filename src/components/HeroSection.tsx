import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [settings, setSettings] = useState({
    hero_name: "Developer",
    hero_tagline: "Full-Stack Developer",
    hero_cta_primary: "View Projects",
    hero_cta_secondary: "Hire Me",
    logo_url: null as string | null,
  });

  useEffect(() => {
    supabase
      .from("site_settings")
      .select("hero_name, hero_tagline, hero_cta_primary, hero_cta_secondary, logo_url")
      .eq("id", 1)
      .single()
      .then(({ data, error }) => {
        if (data && !error) {
          setSettings((prev) => ({ ...prev, ...data }));
        } else {
          // Fallback to default settings if database is not reachable
          setSettings({
            hero_name: "Developer",
            hero_tagline: "Full-Stack Developer",
            hero_cta_primary: "View Projects",
            hero_cta_secondary: "Hire Me",
            logo_url: null,
          });
        }
      });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(185 100% 50% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(185 100% 50% / 0.3) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Floating glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[80px] animate-float" style={{ animationDelay: "3s" }} />

      <div className="section-container relative z-10 text-center">
        {settings.logo_url && (
          <motion.img
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            src={settings.logo_url}
            alt="Avatar"
            className="w-28 h-28 rounded-full mx-auto mb-8 border-2 border-primary/30 glow-cyan object-cover"
          />
        )}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-primary font-mono text-sm mb-4 tracking-widest uppercase"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold mb-6 text-gradient-cyan animated-gradient"
        >
          {settings.hero_name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-xl sm:text-2xl text-muted-foreground font-light mb-10 max-w-2xl mx-auto"
        >
          {settings.hero_tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg">
            <Link to="/projects">{settings.hero_cta_primary}</Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <a href="#plans">{settings.hero_cta_secondary}</a>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
