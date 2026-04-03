import React from 'react';
import { motion } from 'framer-motion';
import { Github, Facebook, Twitter, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com/topics/lms' },
    { icon: <Facebook className="w-5 h-5" />, href: 'https://www.facebook.com/share/1Cjug4KdcK/' },
    { icon: <Twitter className="w-5 h-5" />, href: 'https://x.com/SumayerRaja' },
    { icon: <Instagram className="w-5 h-5" />, href: 'https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2Finvites%2Fcontact%2F%3Figsh%3D1riecwhejk86l%26utm_content%3Dmuxd0yz%26fbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExanZYcm1zWHVBZ1Rid2lXQnNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR5WxdDTQ1wJHqatEnB3pPfWx5W31DpcbebCsdgw-mvFg0rVyZgufohf31u3uA_aem_ap6lJ9t-tS5YkdxIDqlAhg&h=AT4VHq81DkGSd7lOdzOrmDsIrLeePmZYHpWUNTPD_QTLTaBimakGfKT2_BXdUvnMLz-GNrnKPCVplzXi8J1ch-2zbYur8KbDm2FKJpzNtNqOiTiJ_YZ-9Zo1A326jGDJvWLV' },
  ];

  return (
    <footer className="py-20 bg-gray-50 dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-800 overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start"
          >
            <h2 className="text-3xl font-bold font-display text-gray-900 dark:text-white mb-4">
              Abdullah Khan
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-sm text-center md:text-left leading-relaxed">
              Designing and developing modern digital experiences that inspire and perform.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 md:gap-12"
          >
            {footerLinks.map(link => (
              <a 
                key={link.name}
                href={link.href}
                className="text-gray-600 dark:text-gray-400 hover:text-orange-500 font-bold uppercase text-sm tracking-widest transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all shadow-sm hover:scale-110 active:scale-95"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        <div className="h-px bg-gray-200/50 dark:bg-zinc-800 w-full mb-12"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-400 dark:text-zinc-500 font-medium text-sm text-center">
            © {currentYear} Abdullah Khan. All rights reserved. 
            <span className="mx-2">|</span>
            Made with ❤️ for the Web.
          </p>

          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:bg-orange-500 hover:text-white transition-all active:scale-95"
          >
            <span className="text-xs font-bold uppercase tracking-widest">Back to top</span>
            <div className="p-2 bg-gray-50 dark:bg-zinc-800 rounded-full group-hover:bg-orange-400 group-hover:text-white transition-all">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
