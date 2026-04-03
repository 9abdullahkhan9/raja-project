import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      name: 'Modern E-commerce App',
      description: 'A full-stack e-commerce platform built with React, Django, and PostgreSQL. Features include product catalog, user authentication, and secure checkout.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=60',
      liveLink: '#',
      githubLink: '#',
      tags: ['React', 'Django', 'PostgreSQL'],
    },
    {
      name: 'Personal Finance Tracker',
      description: 'A smart finance management tool that tracks expenses, visualizes budgets, and generates financial insights using interactive charts.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
      liveLink: '#',
      githubLink: '#',
      tags: ['React', 'Chart.js', 'Firebase'],
    },
    {
      name: 'AI-Powered Portfolio Builder',
      description: 'A platform that uses AI to generate custom developer portfolios based on GitHub profiles and professional experience.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60',
      liveLink: '#',
      githubLink: '#',
      tags: ['Next.js', 'OpenAI API', 'Tailwind'],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide mb-6 uppercase">
            SELECTED PROJECTS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
            Showcasing My Best Work and Digital Creations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-50 dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-zinc-800 group hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.liveLink} className="p-3 bg-white dark:bg-zinc-800 rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-110">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a href={project.githubLink} className="p-3 bg-white dark:bg-zinc-800 rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-110">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-gray-400 text-xs font-bold rounded-full uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display mb-4 group-hover:text-orange-500 transition-colors">
                  {project.name}
                </h3>
                
                <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex gap-4 mt-auto">
                  <a href={project.liveLink} className="text-gray-900 dark:text-white font-bold flex items-center gap-1 hover:text-orange-500 transition-colors text-sm uppercase tracking-wider">
                    Live Demo <ExternalLink className="w-4 h-4" />
                  </a>
                  <a href={project.githubLink} className="text-gray-900 dark:text-white font-bold flex items-center gap-1 hover:text-orange-500 transition-colors text-sm uppercase tracking-wider">
                    GitHub <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
