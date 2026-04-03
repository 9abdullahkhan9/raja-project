import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  title: string;
  description: string | null;
  price: number;
  category: string | null;
  images: string[] | null;
  thumbnail: string | null;
  product_type: string | null;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (data && data.length > 0 && !error) {
          setProducts(data);
        } else {
          // Fallback products if database is not reachable
          setProducts([
            {
              id: "p1",
              title: "E-commerce UI Kit",
              description: "A comprehensive UI kit for modern e-commerce stores with React and Tailwind CSS.",
              price: 29,
              category: "UI Kit",
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=400&q=80",
              product_type: "paid"
            },
            {
              id: "p2",
              title: "React Admin Dashboard",
              description: "Responsive admin dashboard with dark mode support and interactive charts.",
              price: 19,
              category: "Dashboard",
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&q=80",
              product_type: "paid"
            },
            {
              id: "p3",
              title: "Portfolio Template",
              description: "Modern portfolio template for developers using Framer Motion.",
              price: 0,
              category: "Template",
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
              product_type: "free"
            },
            {
              id: "p4",
              title: "Tailwind Component Library",
              description: "50+ reusable Tailwind CSS components for faster development.",
              price: 15,
              category: "Components",
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&q=80",
              product_type: "paid"
            },
            {
              id: "p5",
              title: "Django API Starter",
              description: "Ready-to-use Django REST Framework starter kit with JWT auth.",
              price: 10,
              category: "Backend",
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=400&q=80",
              product_type: "paid"
            }
          ]);
        }
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const filtered = filter
    ? products.filter((p) => p.category === filter)
    : products;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container">
          <h1 className="text-5xl font-display font-bold text-gradient-cyan mb-4">Products</h1>
          <p className="text-muted-foreground mb-8">Digital products, templates & tools</p>

          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <Button
                variant={!filter ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("")}
              >
                All
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={filter === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat!)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="glass rounded-xl overflow-hidden animate-pulse">
                  <div className="aspect-video bg-muted" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                    <div className="h-4 bg-muted rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No products yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <Link key={product.id} to={`/products/${product.id}`} className="block">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="glass rounded-xl overflow-hidden group card-glow cursor-pointer h-full"
                  >
                    <div className="aspect-video bg-muted overflow-hidden">
                      {(product.thumbnail || product.images?.[0]) ? (
                        <img src={product.thumbnail || product.images![0]} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-xs">No Image</div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-foreground mb-1 truncate">{product.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
                      <div className="flex items-center justify-between">
                        {product.product_type === 'free' ? (
                          <span className="font-mono text-accent font-bold text-sm">Free</span>
                        ) : (
                          <span className="font-mono text-primary font-bold">${product.price}</span>
                        )}
                        <span className="text-xs text-primary group-hover:underline">View Details</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
