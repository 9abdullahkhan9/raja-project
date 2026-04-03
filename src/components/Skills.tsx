import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', progress: 95 },
        { name: 'CSS', progress: 90 },
        { name: 'JavaScript', progress: 85 },
        { name: 'React', progress: 80 },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Python', progress: 90 },
        { name: 'Django', progress: 85 },
      ],
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', progress: 85 },
        { name: 'PostgreSQL', progress: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-zinc-900/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide mb-6">
            MY SKILLS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
            Technical Expertise in Modern Web Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-zinc-800 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display mb-8 text-center uppercase tracking-wider">
                {category.title}
              </h3>
              
              <div className="flex flex-col gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center px-1">
                      <span className="font-bold text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-orange-500 font-bold text-sm">{skill.progress}%</span>
                    </div>
                    <div className="h-3 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden border border-gray-100/50 dark:border-zinc-700 p-[2px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-orange-500 rounded-full shadow-lg shadow-orange-500/20"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
