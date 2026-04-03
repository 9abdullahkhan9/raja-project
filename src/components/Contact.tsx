import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Facebook, Send, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-5 flex flex-col gap-10"
        >
          <div className="flex flex-col gap-4">
            <div className="inline-block px-4 py-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-bold w-fit tracking-wide mb-4 uppercase">
              GET IN TOUCH
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
              Let's Discuss Your Next Big Project
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed max-w-md">
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="flex flex-col gap-8">
            <a href="mailto:developerabdullahkhan@gmail.com" className="flex items-center gap-6 group no-underline transition-transform hover:translate-x-2">
              <div className="p-5 bg-gray-50/50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-800 transition-all shadow-sm">
                <Mail className="w-6 h-6 text-gray-900 dark:text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded mb-1">Email Me</span>
                <span className="text-lg font-bold text-orange-600 dark:text-orange-400 px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded break-all">developerabdullahkhan@gmail.com</span>
              </div>
            </a>

            <a href="tel:+88019866252869" className="flex items-center gap-6 group no-underline transition-transform hover:translate-x-2">
              <div className="p-5 bg-gray-50/50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-800 transition-all shadow-sm">
                <Phone className="w-6 h-6 text-gray-900 dark:text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded mb-1">Call Me</span>
                <span className="text-lg font-bold text-orange-600 dark:text-orange-400 px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded">+880 19866252869</span>
              </div>
            </a>

            <a href="https://www.google.com/maps/search/?api=1&query=khulna,Bangladesh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group no-underline transition-transform hover:translate-x-2">
              <div className="p-5 bg-gray-50/50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-800 transition-all shadow-sm">
                <MapPin className="w-6 h-6 text-gray-900 dark:text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded mb-1">Location</span>
                <span className="text-lg font-bold text-orange-600 dark:text-orange-400 px-2 py-0.5 bg-orange-50 dark:bg-orange-950/30 rounded">khulna, Bangladesh</span>
              </div>
            </a>
          </div>

          <div className="flex gap-4 mt-4">
            <a href="https://github.com/topics/lms" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all hover:scale-110 active:scale-95 shadow-sm">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.facebook.com/share/1Cjug4KdcK/" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-50 dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:bg-[#1877F2] hover:text-white transition-all hover:scale-110 active:scale-95 shadow-sm">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-7 bg-gray-50 dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-14 border border-gray-100 dark:border-zinc-800 shadow-xl shadow-gray-200/50 dark:shadow-none"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Your Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 p-5 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all text-gray-900 dark:text-white font-medium placeholder:text-gray-300 dark:placeholder:text-zinc-600 shadow-sm"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Your Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 p-5 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all text-gray-900 dark:text-white font-medium placeholder:text-gray-300 dark:placeholder:text-zinc-600 shadow-sm"
              />
            </div>
            <div className="md:col-span-2 flex flex-col gap-3">
              <label className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1">Your Message</label>
              <textarea 
                rows={5}
                placeholder="How can I help you?"
                className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 p-5 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all text-gray-900 dark:text-white font-medium placeholder:text-gray-300 dark:placeholder:text-zinc-600 shadow-sm resize-none"
              />
            </div>
            <div className="md:col-span-2">
              <a 
                href="https://web.whatsapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-black dark:bg-white text-white dark:text-black px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-900 dark:hover:bg-zinc-100 transition-all shadow-xl shadow-zinc-200 dark:shadow-none group active:scale-95 no-underline"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
