import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link } from "react-router-dom";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_tags: string[] | null;
  demo_url: string | null;
  github_url: string | null;
  thumbnail: string | null;
}

export default function ProjectsPreview() {
  const [projects, setProjects] = useState<Project[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8)
      .then(({ data, error }) => {
        if (data && data.length > 0 && !error) {
          setProjects(data as Project[]);
        } else {
          // Fallback projects if database is not reachable
          setProjects([
            {
              id: "1",
              title: "Django E-commerce Platform",
              description: "A full-featured e-commerce platform built with Django and PostgreSQL.",
              tech_tags: ["Django", "PostgreSQL", "Stripe"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80"
            },
            {
              id: "2",
              title: "React Portfolio Template",
              description: "A modern, responsive portfolio template for developers.",
              tech_tags: ["React", "Tailwind CSS"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80"
            },
            {
              id: "3",
              title: "Real-time Chat App",
              description: "A real-time chat app using Socket.io and React.",
              tech_tags: ["Node.js", "React", "Socket.io"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80"
            },
            {
              id: "4",
              title: "Django Blog CMS",
              description: "A custom Content Management System for bloggers.",
              tech_tags: ["Django", "Markdown"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80"
            },
            {
              id: "5",
              title: "Task Management Dashboard",
              description: "A productivity tool with drag-and-drop features.",
              tech_tags: ["React", "Redux"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80"
            },
            {
              id: "6",
              title: "Django Inventory System",
              description: "A management system for tracking warehouse inventory.",
              tech_tags: ["Django", "HTMX"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
            },
            {
              id: "7",
              title: "Weather Forecast Dashboard",
              description: "A weather app providing real-time data.",
              tech_tags: ["React", "API"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1592210633468-17685600d89c?w=800&q=80"
            },
            {
              id: "8",
              title: "Python Web Scraper",
              description: "An automated tool to extract data from websites.",
              tech_tags: ["Python", "BeautifulSoup"],
              demo_url: "#",
              github_url: "#",
              thumbnail: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&q=80"
            }
          ]);
        }
      });
  }, []);

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-display font-bold mb-4 text-gradient-cyan"
            >
              Featured Projects
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground"
            >
              A selection of my recent works across various technologies and domains.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/projects" className="flex items-center gap-2 text-primary hover:underline font-semibold group">
              View All Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 border border-transparent hover:border-primary/30"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              {project.thumbnail && (
                <div className="aspect-video bg-muted overflow-hidden relative">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ArrowRight className="text-white w-8 h-8" />
                  </div>
                </div>
              )}
              <div className="p-5">
                <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{project.description}</p>
                {project.tech_tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech_tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/20">{tag}</span>
                    ))}
                  </div>
                )}
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/projects/${project.id}`);
                    }}
                    className="text-xs text-primary flex items-center gap-1.5 font-semibold hover:underline"
                  >
                    View Details
                  </button>
                  {project.demo_url && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.demo_url!, "_blank");
                      }}
                      className="text-xs text-muted-foreground flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
