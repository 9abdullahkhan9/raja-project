import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLocation, useNavigate } from "react-router-dom";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_tags: string[] | null;
  demo_url: string | null;
  github_url: string | null;
  thumbnail: string | null;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    const tag = new URLSearchParams(location.search).get("tag");
    setActiveTag(tag);
  }, [location.search]);

  useEffect(() => {
    supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (data && !error) {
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
              thumbnail: "https://images.unsplash.com/photo-1558486012-810a8a4c3c76?w=800&q=80"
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
        setLoading(false);
      });
  }, []);

  const filteredProjects = activeTag
    ? projects.filter(p => p.tech_tags?.some(tag => tag.toLowerCase() === activeTag.toLowerCase()))
    : projects;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container">
          <h1 className="text-5xl font-display font-bold text-gradient-cyan mb-4">Projects</h1>
          <p className="text-muted-foreground mb-8">A collection of my recent work</p>

          <div className="flex flex-wrap gap-2 mb-12">
            <button onClick={() => navigate("/projects")} className={`px-3 py-1 text-sm rounded-full transition-colors ${
              !activeTag ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-muted"
            }`}>All</button>
            {[...new Set(projects.flatMap(p => p.tech_tags || []))].map(tag => (
              <button 
                key={tag}
                onClick={() => navigate(`/projects?tag=${tag}`)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  activeTag === tag ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-muted"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="glass rounded-xl overflow-hidden animate-pulse">
                  <div className="aspect-video bg-muted" />
                  <div className="p-5 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No projects yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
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
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{project.description}</p>
                    {project.tech_tags && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech_tags.map((tag) => (
                          <button 
                            key={tag} 
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/projects?tag=${tag}`);
                            }}
                            className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/20 hover:bg-primary/20 transition-colors"
                          >
                            {tag}
                          </button>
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
                      {project.demo_url && project.demo_url !== '#' && (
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
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
