import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, RefreshCw } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email"),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const generateCaptcha = () => {
    const num = Math.floor(1000 + Math.random() * 9000); // 4 digit random number
    setCaptcha(String(num));
    setUserCaptcha("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (userCaptcha !== captcha) {
      toast.error("Incorrect captcha code. Please try again.");
      generateCaptcha();
      return;
    }

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    setSubmitting(true);
    
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name,
      email: form.email,
      message: form.message
    });

    if (error) {
      toast.error("Failed to send message. Please try again later.");
    } else {
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
      generateCaptcha();
    }
    
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container max-w-2xl px-4">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-gradient-cyan mb-4 text-center md:text-left"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mb-12 text-center md:text-left"
          >
            Have a question or want to work together? Drop me a message.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6 admin-card p-6 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg glass border-border bg-card/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg glass border-border bg-card/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-lg glass border-border bg-card/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Captcha Section */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-foreground">Security Check</label>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="relative select-none filter blur-[0.5px] bg-muted/30 px-6 py-2 rounded-lg border border-border overflow-hidden">
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '4px 4px' }} />
                    <span className="text-2xl font-mono font-bold tracking-widest text-primary italic opacity-60 line-through decoration-primary/30">
                      {captcha}
                    </span>
                  </div>
                  <button type="button" onClick={generateCaptcha} className="p-2 text-muted-foreground hover:text-primary transition-colors">
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  required
                  maxLength={4}
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value.replace(/\D/g, ""))}
                  className="w-full sm:w-32 px-4 py-3 rounded-lg glass border-border bg-card/10 text-foreground text-center font-mono text-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Code"
                />
              </div>
              <p className="text-xs text-muted-foreground italic">Type the 4-digit code shown above to verify you are human.</p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-cyan inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Send className="h-4 w-4" /> {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>

          <div className="mt-16 flex justify-center md:justify-start gap-8">
            {[
              { icon: Github, label: "GitHub" },
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Twitter, label: "Twitter" },
              { icon: Mail, label: "Email" },
            ].map((s) => (
              <span key={s.label} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer group">
                <s.icon className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
