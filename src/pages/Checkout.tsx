import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface PaymentMethod {
  id: string;
  name: string;
  address: string;
  icon_url: string | null;
}

const checkoutSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email"),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  notes: z.string().trim().max(500).optional(),
  payment_method_id: z.string().min(1, "Payment method is required"),
});

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "", payment_method_id: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);

  useEffect(() => {
    supabase
      .from("payment_methods")
      .select("*")
      .eq("is_active", true)
      .order("created_at")
      .then(({ data }) => {
        if (data) {
          setPaymentMethods(data);
          if (data.length > 0) {
            setForm(prev => ({ ...prev, payment_method_id: data[0].id }));
          }
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    setSubmitting(true);
    const orderItems = items.map((i) => ({
      product_id: i.id,
      title: i.title,
      price: i.price,
      qty: i.quantity,
    }));

    const { data: orderData, error } = await supabase.from("orders").insert({
      customer_name: form.name,
      customer_email: form.email,
      customer_phone: form.phone,
      notes: form.notes || null,
      items: orderItems,
      total,
      payment_method_id: form.payment_method_id,
      status: "pending",
    } as never).select().single();

    if (error || !orderData) {
      console.error("Order insertion error:", error || "No order data returned");
      toast.error("Failed to place order: " + (error?.message || "Please try again."));
      setSubmitting(false);
      return;
    }

    try {
      const { data: edgeData, error: edgeError } = await supabase.functions.invoke('create-oxapay-invoice', {
        body: { 
          order_id: orderData.id, 
          amount: total, 
          email: form.email, 
          name: form.name 
        }
      });

      console.log("Edge function response data:", edgeData);
      console.log("Edge function response error:", edgeError);

      if (edgeError) {
        console.error("Supabase edge function error:", edgeError);
        throw edgeError;
      }

      if (!edgeData || !edgeData.payment_url) {
        throw new Error("Invalid response from payment server");
      }

      // Send initial order confirmation email
      supabase.functions.invoke("send-email", {
        body: {
          to: form.email,
          subject: "Order Received - Digital Canvas",
          html: `<h3>Order Received!</h3><p>Hello ${form.name}, we have received your order #${orderData.id}.</p><p>Total: $${total.toFixed(2)}</p><p>Please complete your payment to finalize the order.</p>`
        }
      }).catch(e => console.error("Immediate email error:", e));

      clearCart();
      window.location.href = edgeData.payment_url;
    } catch (err: unknown) {
      console.error("Detailed payment generation error:", err);
      toast.error("Failed to generate payment url: " + (err instanceof Error ? err.message : String(err)));
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="section-container max-w-2xl text-center py-20">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
              <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
            </motion.div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-8">Thank you for your purchase. We'll review your payment and get back to you via email.</p>
            <Button asChild>
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const inputClass = "w-full px-4 py-3 rounded-lg glass border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container max-w-5xl">
          <h1 className="text-5xl font-display font-bold text-gradient-cyan mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <form id="checkout-form" onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                  placeholder="you@example.com"
                />
                <p className="text-xs text-muted-foreground mt-1">Your product will be delivered to this email</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Order Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  className={`${inputClass} resize-none`}
                  placeholder="Any special requests..."
                />
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Select Payment Method *</label>
                
                {paymentMethods.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No payment methods available.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {paymentMethods.map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setForm({ ...form, payment_method_id: pm.id })}
                        className={`text-left p-4 rounded-xl border transition-all ${
                          form.payment_method_id === pm.id
                            ? "border-primary bg-primary/10 glow-cyan"
                            : "border-border glass hover:border-primary/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {pm.icon_url && (
                            <img src={pm.icon_url} alt={pm.name} className="w-8 h-8 rounded object-cover" />
                          )}
                          <div>
                            <p className="font-medium text-foreground text-sm">{pm.name}</p>
                            <p className="text-xs text-muted-foreground font-mono">{pm.address}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting || items.length === 0}
                className="w-full"
              >
                {submitting ? "Processing..." : `Confirm Order & Pay`}
              </Button>
            </form>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="glass rounded-xl p-6 sticky top-24">
                <h3 className="font-display font-semibold text-foreground mb-4">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      {item.image && (
                        <img src={item.image} alt={item.title} className="w-12 h-8 rounded object-cover flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground truncate">{item.title}</p>
                        <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                      </div>
                      <span className="font-mono text-foreground text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-display font-semibold text-foreground">Total</span>
                  <span className="font-mono font-bold text-primary text-lg">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
