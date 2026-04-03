import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Github, ArrowLeft, Globe, Code2, Calendar, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_tags: string[] | null;
  demo_url: string | null;
  github_url: string | null;
  thumbnail: string | null;
  created_at: string;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    const fetchProject = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .single();

      if (data && !error) {
        setProject(data as Project);
      } else {
        // Fallback for demo if DB entry is not found
        const fallbackProjects: Project[] = [
          {
            id: "1",
            title: "Django E-commerce Platform",
            description: "A full-featured e-commerce platform built with Django and PostgreSQL, featuring payment integration and user management.",
            tech_tags: ["Django", "PostgreSQL", "Stripe", "Redis"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "2",
            title: "React Portfolio Template",
            description: "A modern, responsive portfolio template for developers.",
            tech_tags: ["React", "Tailwind CSS"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "3",
            title: "Real-time Chat App",
            description: "A real-time chat app using Socket.io and React.",
            tech_tags: ["Node.js", "React", "Socket.io"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "4",
            title: "Django Blog CMS",
            description: "A custom Content Management System for bloggers.",
            tech_tags: ["Django", "Markdown"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "5",
            title: "Task Management Dashboard",
            description: "A productivity tool with drag-and-drop features.",
            tech_tags: ["React", "Redux"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "6",
            title: "Django Inventory System",
            description: "A management system for tracking warehouse inventory.",
            tech_tags: ["Django", "HTMX"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "7",
            title: "Weather Forecast Dashboard",
            description: "A weather app providing real-time data.",
            tech_tags: ["React", "API"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1558486012-810a8a4c3c76?w=800&q=80",
            created_at: new Date().toISOString()
          },
          {
            id: "8",
            title: "Python Web Scraper",
            description: "An automated tool to extract data from websites.",
            tech_tags: ["Python", "BeautifulSoup"],
            demo_url: "#",
            github_url: "#",
            thumbnail: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&q=80",
            created_at: new Date().toISOString()
          }
        ];
        const found = fallbackProjects.find(p => p.id === id);
        if (found) {
          setProject(found as Project);
        } else {
          // If no specific fallback is found, prevent crashing.
          setProject(null);
        }
      }
      setLoading(false);
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-10 w-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-display font-bold text-foreground mb-4">Project Not Found</h2>
        <Button onClick={() => navigate("/projects")}>Back to Projects</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="section-container">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side: Image and Basic Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="aspect-video rounded-2xl overflow-hidden border border-border/50 bg-muted shadow-2xl shadow-primary/5">
                {project.thumbnail ? (
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Globe className="h-20 w-20 text-muted-foreground/20" />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                {project.demo_url && project.demo_url !== '#' && (
                  <Button asChild size="lg" className="flex-1 gap-2">
                    <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                      <Globe className="h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                )}
                {project.github_url && project.github_url !== '#' && (
                  <Button asChild variant="outline" size="lg" className="flex-1 gap-2">
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" /> Source Code
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Right Side: Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">{project.title}</h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    {new Date(project.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary" />
                    Project
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" /> Project Overview
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {project.description || "This project represents a sophisticated implementation of modern web technologies. It focuses on scalability, performance, and user-centric design to solve real-world problems effectively."}
                </p>
              </div>

              {project.tech_tags && project.tech_tags.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-bold text-foreground">Technologies Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {project.tech_tags.map((tag) => (
                      <Link 
                        to={`/projects?tag=${tag}`}
                        key={tag} 
                        className="px-6 py-2.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-bold hover:bg-primary/20 hover:scale-105 transition-all glow-cyan"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-4">
                <h4 className="font-bold text-foreground">Interested in a similar project?</h4>
                <p className="text-sm text-muted-foreground">
                  I can build a custom solution tailored to your specific business needs using the same high-quality stack.
                </p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link to="/contact">Let's discuss your project &rarr;</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
