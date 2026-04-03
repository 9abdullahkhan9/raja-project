import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

interface Stat {
  label: string;
  value: string;
}

export default function AboutSection() {
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    supabase
      .from("about_stats")
      .select("label, value")
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (data && data.length > 0 && !error) {
          setStats(data);
        } else {
          // Fallback if database is not reachable
          setStats([
            { label: "Years Experience", value: "3+" },
            { label: "Projects Completed", value: "20+" },
            { label: "Happy Clients", value: "15+" },
            { label: "Technologies", value: "10+" },
          ]);
        }
      });
  }, []);

  return (
    <section className="py-24">
      <div className="section-container">
        <h2 className="text-4xl font-display font-bold text-center mb-4 text-gradient-cyan">About Me</h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          I'm a passionate full-stack developer specializing in Django and React. 
          I build robust, scalable web applications with clean code and exceptional user experiences.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(var(--primary-rgb), 0.05)",
                borderColor: "rgba(var(--primary-rgb), 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="glass rounded-xl p-6 text-center cursor-pointer transition-all duration-300 border border-transparent hover:shadow-lg hover:shadow-primary/10 group"
              onClick={() => {
                // Just a small visual feedback for now as per "সুন্দর ভাবে কাজ করে"
                console.log(`Clicked ${stat.label}: ${stat.value}`);
              }}
            >
              <p className="text-3xl font-display font-bold text-primary mb-1 group-hover:scale-110 transition-transform duration-300">{stat.value}</p>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
