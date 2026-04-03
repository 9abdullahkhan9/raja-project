import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 bg-gradient-to-b from-white to-gray-50 dark:from-zinc-950 dark:to-zinc-900 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Content */}
        <div className="flex flex-col text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide mb-8 uppercase"
          >
            Welcome to my portfolio
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold font-display text-gray-900 dark:text-white mb-6 leading-[1.1]"
          >
            Abdullah <span className="text-gray-400 dark:text-zinc-600">Khan</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-medium text-orange-500 mb-8"
          >
            Full Stack Web Developer
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mb-12 leading-relaxed"
          >
            I build modern, scalable web applications with a focus on clean code and exceptional user experience. 
            Specializing in React, Django, and modern cloud technologies.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a 
              href="#contact"
              className="bg-black dark:bg-white text-white dark:text-black px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-900 dark:hover:bg-zinc-100 transition-all shadow-xl shadow-zinc-200 dark:shadow-none group active:scale-95"
            >
              Hire Me
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button className="bg-white dark:bg-zinc-800 text-black dark:text-white border border-gray-100 dark:border-zinc-700 px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all shadow-lg shadow-gray-200/50 dark:shadow-none hover:scale-105 active:scale-95">
              Download CV
              <Download className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Right Side: Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Abstract Shape Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-100/50 dark:bg-orange-900/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
          
          <div className="relative w-full max-w-md aspect-[4/5] overflow-hidden rounded-[3rem] shadow-2xl border-8 border-white dark:border-zinc-800 group">
            <img 
              src="/abdullah-khan.jpg" 
              alt="Abdullah Khan"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Floating Stats or Tags */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 bg-white dark:bg-zinc-800 p-5 rounded-3xl shadow-xl border border-gray-100 dark:border-zinc-700 hidden md:block z-20"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="font-bold text-gray-900 dark:text-white">Open for Collaborations</span>
            </div>
          </motion.div>

          {/* Additional Floating Tech Icons */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -right-6 bg-white dark:bg-zinc-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-700 hidden md:flex items-center gap-3 z-20"
          >
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center border-2 border-white dark:border-zinc-800">
                <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400">Py</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center border-2 border-white dark:border-zinc-800">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">Re</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-950/50 flex items-center justify-center border-2 border-white dark:border-zinc-800">
                <span className="text-[10px] font-bold text-green-600 dark:text-green-400">Dj</span>
              </div>
            </div>
            <span className="font-bold text-sm text-gray-700 dark:text-gray-300">Top Rated Expert</span>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
