import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, X, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  title: string;
  description: string | null;
  long_description: string | null;
  price: number;
  demo_url: string | null;
  images: string[] | null;
  thumbnail: string | null;
  screenshots: string[] | null;
  category: string | null;
  product_type: string | null;
  download_link: string | null;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [related, setRelated] = useState<Product[]>([]);

  useEffect(() => {
    if (!id) return;
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (data && !error) {
          setProduct(data as Product);
          supabase
            .from("products")
            .select("*")
            .neq("id", id)
            .eq("category", data.category || "")
            .limit(4)
            .then(({ data: rel }) => {
              if (rel && rel.length > 0) {
                setRelated(rel as Product[]);
              } else {
                supabase
                  .from("products")
                  .select("*")
                  .neq("id", id)
                  .limit(4)
                  .then(({ data: fallback }) => {
                    if (fallback) setRelated(fallback as Product[]);
                  });
              }
            });
        } else {
          // Fallback if specific product is not found in database
          const fallbackProducts = [
            {
              id: "p1",
              title: "E-commerce UI Kit",
              description: "A comprehensive UI kit for modern e-commerce stores.",
              long_description: "This UI kit includes everything you need to build a high-converting e-commerce store. With over 50+ components and 10+ pages, it's the perfect starting point for your next project.",
              price: 29,
              category: "UI Kit",
              images: ["https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80"],
              thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=400&q=80",
              product_type: "paid",
              screenshots: ["https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"],
              download_link: "#"
            },
            {
              id: "p2",
              title: "React Admin Dashboard",
              description: "Responsive admin dashboard with dark mode support.",
              long_description: "A powerful React-based admin dashboard with full dark mode support, custom charts, and a clean user interface.",
              price: 19,
              category: "Dashboard",
              images: ["https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80"],
              thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&q=80",
              product_type: "paid",
              screenshots: ["https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80"],
              download_link: "#"
            }
          ];
          const foundFallback = fallbackProducts.find(p => p.id === id);
          if (foundFallback) {
            setProduct(foundFallback as Product);
            setRelated(fallbackProducts.filter(p => p.id !== id) as Product[]);
          }
        }
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.thumbnail || product.images?.[0] || undefined,
    });
    toast.success(`${product.title} added to cart`);
  };

  const allImages = [
    ...(product?.screenshots || []),
    ...(product?.images || []),
  ].filter(Boolean);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 section-container">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 section-container text-center py-20">
          <p className="text-muted-foreground">Product not found.</p>
          <Button variant="outline" asChild className="mt-4">
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  const isFree = product.product_type === 'free';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="section-container">
          <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              {/* Thumbnail hero */}
              {product.thumbnail && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="aspect-video rounded-xl overflow-hidden bg-muted cursor-pointer"
                  onClick={() => setLightbox(product.thumbnail!)}
                >
                  <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </motion.div>
              )}

              {/* Screenshot gallery */}
              {allImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {allImages.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="aspect-video rounded-xl overflow-hidden bg-muted cursor-pointer"
                      onClick={() => setLightbox(img)}
                    >
                      <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                    </motion.div>
                  ))}
                </div>
              )}

              {!product.thumbnail && allImages.length === 0 && (
                <div className="aspect-video rounded-xl bg-muted flex items-center justify-center text-muted-foreground font-mono">No Images</div>
              )}
            </div>

            {/* Info */}
            <div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-display font-bold text-foreground mb-4">
                {product.title}
              </motion.h1>

              {isFree ? (
                <div className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-mono font-bold text-sm mb-6 border border-accent/30">
                  Free
                </div>
              ) : (
                <p className="text-2xl font-mono text-primary font-bold mb-6">${product.price}</p>
              )}

              <p className="text-muted-foreground leading-relaxed mb-8 whitespace-pre-wrap">{product.description}</p>

              <div className="flex flex-col sm:flex-row gap-4">
                {isFree && product.download_link ? (
                  <Button asChild size="lg">
                    <a href={product.download_link} target="_blank" rel="noopener noreferrer">
                      <Download className="h-4 w-4" /> Download Now
                    </a>
                  </Button>
                ) : (
                  <Button onClick={handleAddToCart} size="lg">
                    Add to Cart
                  </Button>
                )}
                {product.demo_url && (
                  <Button variant="outline" asChild size="lg">
                    <a href={product.demo_url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Long Description */}
          {product.long_description && (
            <div className="mt-16">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">About this product</h2>
              <div className="glass rounded-xl p-8">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{product.long_description}</p>
              </div>
            </div>
          )}

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">Related Products</h2>
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin">
                {related.map((p) => (
                  <Link key={p.id} to={`/products/${p.id}`} className="glass rounded-xl overflow-hidden hover:-translate-y-1 transition-transform card-glow min-w-[250px] flex-shrink-0">
                    <div className="aspect-video bg-muted overflow-hidden">
                      {(p.thumbnail || p.images?.[0]) ? (
                        <img src={p.thumbnail || p.images![0]} alt={p.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs font-mono">No Image</div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-foreground truncate">{p.title}</h3>
                      {p.product_type === 'free' ? (
                        <span className="font-mono text-accent text-sm">Free</span>
                      ) : (
                        <span className="font-mono text-primary text-sm">${p.price}</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-foreground" onClick={() => setLightbox(null)}>
              <X className="h-8 w-8" />
            </button>
            <img src={lightbox} alt="Product" className="max-w-full max-h-[90vh] rounded-xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
