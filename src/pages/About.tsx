import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillsSection from "@/components/SkillsSection";

const timeline = [
  { year: "2024–Present", title: "Senior Full-Stack Developer", desc: "Building scalable SaaS products with Django & React" },
  { year: "2022–2024", title: "Backend Developer", desc: "Designed REST APIs and microservices architecture" },
  { year: "2021–2022", title: "Junior Developer", desc: "Started with Django web development and Python scripting" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container">
          <h1 className="text-5xl font-display font-bold text-gradient-cyan mb-4">About Me</h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-muted-foreground max-w-2xl mb-16 leading-relaxed"
          >
            I'm a passionate full-stack developer with expertise in Django and React. 
            I love turning complex problems into simple, elegant solutions. 
            My focus is on creating robust backends with beautiful, responsive frontends.
          </motion.p>

          {/* Timeline */}
          <h2 className="text-2xl font-display font-bold text-foreground mb-8">Experience</h2>
          <div className="space-y-6 mb-16">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="glass rounded-xl p-6 flex flex-col sm:flex-row gap-4"
              >
                <span className="font-mono text-primary text-sm whitespace-nowrap">{item.year}</span>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <SkillsSection />
        </div>
      </div>
      <Footer />
    </div>
  );
}
