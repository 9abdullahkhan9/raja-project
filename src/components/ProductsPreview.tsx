import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  title: string;
  description: string | null;
  price: number;
  images: string[] | null;
  thumbnail: string | null;
  product_type: string | null;
}

export default function ProductsPreview() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("id, title, description, price, images, thumbnail, product_type")
      .order("created_at", { ascending: false })
      .limit(8)
      .then(({ data, error }) => {
        if (data && data.length > 0 && !error) {
          setProducts(data);
        } else {
          // Fallback products if database is not reachable
          setProducts([
            {
              id: "p1",
              title: "E-commerce UI Kit",
              description: "A comprehensive UI kit for modern e-commerce stores.",
              price: 29,
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=400&q=80",
              product_type: "paid"
            },
            {
              id: "p2",
              title: "React Admin Dashboard",
              description: "Responsive admin dashboard with dark mode support.",
              price: 19,
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&q=80",
              product_type: "paid"
            },
            {
              id: "p3",
              title: "Portfolio Template",
              description: "Free portfolio template for developers.",
              price: 0,
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
              product_type: "free"
            },
            {
              id: "p4",
              title: "Tailwind Component Library",
              description: "50+ reusable Tailwind CSS components.",
              price: 15,
              images: [],
              thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&q=80",
              product_type: "paid"
            }
          ]);
        }
      });
  }, []);

  // Remove the if (products.length === 0) return null; to ensure we always show something

  return (
    <section className="py-24">
      <div className="section-container">
        <h2 className="text-4xl font-display font-bold text-center mb-4 text-gradient-cyan">Products</h2>
        <p className="text-center text-muted-foreground mb-12">Digital products & templates</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <Link key={product.id} to={`/products/${product.id}`} className="block">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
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

        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link to="/products" className="inline-flex items-center gap-2">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
