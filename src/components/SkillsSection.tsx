import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { X, CheckCircle2 } from "lucide-react";

interface Skill {
  name: string;
  level: number;
  label: string;
  description?: string;
}

function SkillBar({ name, level, label, index, inView, onClick }: { name: string; level: number; label: string; index: number; inView: boolean; onClick: () => void }) {
  return (    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary-rgb), 0.03)" }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="admin-card p-6 cursor-pointer transition-all duration-300 border border-transparent hover:border-primary/30 relative overflow-hidden group"
    >
      <div className="flex justify-between items-center mb-3">
        <span className="font-display font-bold text-foreground group-hover:text-primary transition-colors">{name}</span>
        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{label}</span>
      </div>
      
      <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden relative border border-border/50">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary/60 to-primary relative"
        >
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2"
          />
        </motion.div>
      </div>
      <div className="flex justify-end mt-1.5">
        <span className="text-[10px] font-mono text-muted-foreground group-hover:text-primary/70 transition-colors">{level}%</span>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    supabase
      .from("skills")
      .select("name, level, label, description")
      .order("level", { ascending: false })
      .then(({ data, error }) => {
        if (data && data.length > 0 && !error) {
          setSkills(data);
        } else {
          setSkills([
            { name: "Django", level: 95, label: "Expert", description: "Expert in Django framework for building robust and scalable backends. Proficient in ORM, authentication, and security." },
            { name: "Django REST API", level: 92, label: "Expert", description: "Building high-performance RESTful APIs using Django Rest Framework. Experienced in JWT, Serializers, and ViewSets." },
            { name: "HTML / CSS", level: 85, label: "Advanced", description: "Modern and semantic HTML5 along with advanced CSS3 for building beautiful, responsive web structures." },
            { name: "TailwindCSS", level: 82, label: "Advanced", description: "Utility-first CSS framework for rapid UI development. Expertise in custom configurations and responsive designs." },
            { name: "React.js", level: 80, label: "Advanced", description: "Building interactive user interfaces with React.js. Proficient in Hooks, Context API, and State Management." },
            { name: "JavaScript", level: 78, label: "Proficient", description: "Strong foundation in core JavaScript (ES6+), DOM manipulation, and asynchronous programming." },
          ]);
        }
      });
  }, []);

  return (
    <section id="skills" className="py-24 bg-background/50 relative overflow-hidden" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-4 text-gradient-cyan"
          >
            Technical Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            Click on any skill to see detailed information about my proficiency and experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              {...skill}
              index={i}
              inView={inView}
              onClick={() => setSelectedSkill(skill)}
            />
          ))}
        </div>
      </div>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="admin-card w-full max-w-lg relative overflow-hidden p-8 shadow-2xl shadow-primary/20 border-primary/30"
            >
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">{selectedSkill.name}</h3>
                  <span className="text-sm font-semibold text-primary">{selectedSkill.label} • {selectedSkill.level}% Proficiency</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {selectedSkill.description || "Detailed information for this skill will be available soon. I have extensive experience using this technology in various professional projects."}
                </p>
                
                <div className="pt-6 border-t border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Capabilities:</h4>
                  <ul className="grid grid-cols-1 gap-2">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Professional experience in real-world projects
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Clean and maintainable code architecture
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Optimization and performance tuning
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setSelectedSkill(null)}
                className="w-full mt-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity"
              >
                Close Details
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
