import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Terminal, Server, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Web Design',
      description: 'Creating visually stunning, modern, and user-friendly web interfaces that captivate users and drive engagement.',
      icon: <Palette className="w-8 h-8 text-orange-500" />,
    },
    {
      title: 'Backend Development',
      description: 'Building robust, scalable server-side architectures and complex database logic to power your digital applications.',
      icon: <Server className="w-8 h-8 text-orange-500" />,
    },
    {
      title: 'API Development',
      description: 'Designing and implementing secure, efficient REST and GraphQL APIs for seamless integration and communication.',
      icon: <Terminal className="w-8 h-8 text-orange-500" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-zinc-900/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide mb-6 uppercase">
            WHAT I DO
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
            Specialized Services for Modern Businesses
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-10 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-zinc-800 group hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-2"
            >
              <div className="p-6 bg-orange-50 dark:bg-orange-950/50 rounded-3xl mb-8 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              <button className="flex items-center gap-2 text-gray-900 dark:text-white font-bold hover:text-orange-500 transition-all group/btn">
                LEARN MORE
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
