import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export default function Cart() {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container max-w-3xl">
          <h1 className="text-5xl font-display font-bold text-gradient-cyan mb-8">Cart</h1>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-6">Your cart is empty</p>
              <Button variant="outline" asChild>
                <Link to="/products">Browse Products</Link>
              </Button>
            </motion.div>
          ) : (
            <>
              <AnimatePresence mode="popLayout">
                <div className="space-y-4 mb-8">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass rounded-xl p-4 flex items-center gap-4"
                    >
                      <div className="w-20 h-14 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                        {item.image ? (
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs font-mono">Img</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold text-foreground truncate">{item.title}</h3>
                        <p className="font-mono text-primary text-sm">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-primary hover:border-primary/30 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-sm w-8 text-center text-foreground">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-primary hover:border-primary/30 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>

              <div className="glass rounded-xl p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">{itemCount} item(s)</span>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-display font-semibold text-foreground">Subtotal</span>
                  <span className="text-2xl font-mono font-bold text-primary">${total.toFixed(2)}</span>
                </div>
                <Button asChild size="lg" className="w-full">
                  <Link to="/checkout">Proceed to Checkout</Link>
                </Button>
              </div>

              <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mt-6 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Continue Shopping
              </Link>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
