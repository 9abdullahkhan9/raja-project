import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Send, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Plan {
  id: string;
  title: string;
  price: number;
  features: string[];
  is_popular: boolean;
}

interface SiteSettings {
  telegram_username: string | null;
  whatsapp_number: string | null;
}

export default function PlansSection() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const { data: plansData, error: plansError } = await supabase
        .from("pricing_plans")
        .select("*")
        .order("price", { ascending: true });
      
      const { data: settingsData } = await supabase
        .from("site_settings")
        .select("telegram_username, whatsapp_number")
        .single();

      if (plansData && plansData.length > 0 && !plansError) {
        setPlans(plansData);
        // Initially select the popular one
        const popular = plansData.find(p => p.is_popular);
        if (popular) setSelectedPlan(popular.id);
      } else {
        // Fallback plans if database is empty or not reachable
        const fallbackPlans = [
          {
            id: "plan1",
            title: "Basic",
            price: 99,
            features: ["Custom UI Design", "Responsive Layout", "Basic SEO", "1 Month Support"],
            is_popular: false
          },
          {
            id: "plan2",
            title: "Professional",
            price: 249,
            features: ["Advanced Backend Logic", "Database Integration", "Admin Dashboard", "3 Months Support"],
            is_popular: true
          },
          {
            id: "plan3",
            title: "Enterprise",
            price: 499,
            features: ["Full Stack Application", "E-commerce Features", "Custom API Development", "Lifetime Support"],
            is_popular: false
          }
        ];
        setPlans(fallbackPlans);
        setSelectedPlan("plan2"); // Default professional
      }
      
      if (settingsData) {
        setSettings(settingsData);
      } else {
        setSettings({
          telegram_username: "yourusername",
          whatsapp_number: "+1234567890"
        });
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const handlePlanClick = (id: string) => {
    setSelectedPlan(id);
  };

  const handleOrder = (planTitle: string) => {
    const message = `Hello! I'm interested in the ${planTitle} plan. Can we discuss more?`;
    if (settings?.whatsapp_number) {
      window.open(`https://wa.me/${settings.whatsapp_number.replace("+", "")}?text=${encodeURIComponent(message)}`, "_blank");
    } else if (settings?.telegram_username) {
      window.open(`https://t.me/${settings.telegram_username.replace("@", "")}`, "_blank");
    } else {
      window.location.href = `/contact?subject=Plan Inquiry: ${planTitle}`;
    }
  };

  // Removed if (loading) return null; to allow fallback to show quickly

  return (
    <section id="plans" className="section-container py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full"
        >
          Pricing Plans
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-display font-bold text-foreground mt-4 mb-6"
        >
          Choose the Perfect Plan for Your Needs
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg"
        >
          Transparent pricing for high-quality development services. Select a plan to get started.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <motion.div
              key={plan.id}
              onClick={() => handlePlanClick(plan.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`admin-card relative flex flex-col p-8 cursor-pointer transition-all duration-300 transform ${
                isSelected ? "ring-2 ring-primary border-primary bg-primary/5 scale-105 shadow-xl" : "hover:border-primary/50"
              }`}
            >
              {plan.is_popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-display font-bold text-foreground mb-2">{plan.title}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                <span className="text-muted-foreground italic">/project</span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="h-5 w-5 text-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={(e) => {
                  e.stopPropagation(); // Don't trigger plan selection
                  handleOrder(plan.title);
                }}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSelected ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
