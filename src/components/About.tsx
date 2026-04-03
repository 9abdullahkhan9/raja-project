import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Image / Visual */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-orange-100/50 dark:bg-orange-900/20 rounded-3xl -z-10 group-hover:scale-105 transition-transform duration-500"></div>
          <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-gray-100 dark:border-zinc-800">
            <img 
              src="/abdullah-khan.jpg" 
              alt="Abdullah Khan"
              className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Name Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <h3 className="text-white text-3xl font-bold font-display tracking-tight">
                Abdullah Khan
              </h3>
              <p className="text-orange-400 font-medium">Full Stack Developer</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide">
            ABOUT ME
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
            Building Digital Experiences with Passion
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            I'm a dedicated Full Stack Web Developer with a strong foundation in <span className="text-gray-900 dark:text-white font-semibold underline decoration-orange-500/30">Python, Django, and React</span>. 
            My journey in development is driven by a passion for solving complex problems and creating seamless digital experiences.
          </p>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            My career goal is to continuously innovate and build high-performance applications that make a real difference. 
            Whether it's a sleek frontend interface or a robust backend architecture, I bring a focus on scalability and user-centric design to every project.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="p-4 bg-gray-50 dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 hover:shadow-md transition-shadow">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2+</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Years Experience</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 hover:shadow-md transition-shadow">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">20+</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Projects Done</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
