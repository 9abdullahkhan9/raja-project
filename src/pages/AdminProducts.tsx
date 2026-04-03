import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Upload, Image } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  title: string;
  description: string | null;
  long_description: string | null;
  price: number;
  category: string | null;
  demo_url: string | null;
  images: string[] | null;
  thumbnail: string | null;
  screenshots: string[] | null;
  product_type: string | null;
  download_link: string | null;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", long_description: "", price: "", category: "", demo_url: "", product_type: "paid", download_link: "",
  });
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [screenshotPreviews, setScreenshotPreviews] = useState<string[]>([]);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [screenshotFiles, setScreenshotFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = async () => {
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (data) setProducts(data as Product[]);
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const resetForm = () => {
    setForm({ title: "", description: "", long_description: "", price: "", category: "", demo_url: "", product_type: "paid", download_link: "" });
    setEditing(null);
    setShowForm(false);
    setThumbnailPreview(null);
    setScreenshotPreviews([]);
    setThumbnailFile(null);
    setScreenshotFiles([]);
  };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description || "",
      long_description: p.long_description || "",
      price: String(p.price),
      category: p.category || "",
      demo_url: p.demo_url || "",
      product_type: p.product_type || "paid",
      download_link: p.download_link || "",
    });
    setThumbnailPreview(p.thumbnail || null);
    setScreenshotPreviews(p.screenshots || []);
    setShowForm(true);
  };

  const uploadFile = async (file: File, productId: string, prefix: string): Promise<string> => {
    const ext = file.name.split(".").pop();
    const path = `${productId}/${prefix}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file);
    if (error) throw error;
    const { data: urlData } = supabase.storage.from("product-images").getPublicUrl(path);
    return urlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) {
      toast.error("Title is required");
      return;
    }
    if (form.product_type === 'paid' && !form.price) {
      toast.error("Price is required for paid products");
      return;
    }

    setSubmitting(true);

    const data = {
      title: form.title,
      description: form.description || null,
      long_description: form.long_description || null,
      price: form.product_type === 'free' ? 0 : parseFloat(form.price || '0'),
      category: form.category || null,
      demo_url: form.demo_url || null,
      product_type: form.product_type,
      download_link: form.download_link || null,
    };

    let productId = editing?.id;

    if (editing) {
      const { error } = await supabase.from("products").update(data as any).eq("id", editing.id);
      if (error) { toast.error("Failed to update"); setSubmitting(false); return; }
    } else {
      const { data: newProduct, error } = await supabase.from("products").insert(data as any).select("id").single();
      if (error || !newProduct) { toast.error("Failed to create"); setSubmitting(false); return; }
      productId = newProduct.id;
    }

    // Upload thumbnail
    if (thumbnailFile && productId) {
      try {
        const url = await uploadFile(thumbnailFile, productId, "thumb");
        await supabase.from("products").update({ thumbnail: url }).eq("id", productId);
      } catch { toast.error("Thumbnail upload failed"); }
    }

    // Upload screenshots
    if (screenshotFiles.length > 0 && productId) {
      try {
        const urls: string[] = [];
        for (const f of screenshotFiles) {
          const url = await uploadFile(f, productId, "ss");
          urls.push(url);
        }
        const existingScreenshots = editing?.screenshots || [];
        const existing = screenshotPreviews.filter(s => !s.startsWith('blob:'));
        await supabase.from("products").update({ screenshots: [...existing, ...urls] }).eq("id", productId);
      } catch { toast.error("Screenshot upload failed"); }
    } else if (editing && productId) {
      // Update existing screenshots (removals)
      const existing = screenshotPreviews.filter(s => !s.startsWith('blob:'));
      await supabase.from("products").update({ screenshots: existing }).eq("id", productId);
    }

    toast.success(editing ? "Product updated" : "Product created");
    resetForm();
    fetchProducts();
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await supabase.from("products").delete().eq("id", id);
    toast.success("Product deleted");
    fetchProducts();
  };

  const handleThumbnailSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailFile(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleScreenshotsSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remaining = 3 - screenshotPreviews.length;
    const toAdd = files.slice(0, remaining);
    setScreenshotFiles(prev => [...prev, ...toAdd]);
    setScreenshotPreviews(prev => [...prev, ...toAdd.map(f => URL.createObjectURL(f))]);
  };

  const removeScreenshot = (index: number) => {
    const url = screenshotPreviews[index];
    setScreenshotPreviews(prev => prev.filter((_, i) => i !== index));
    if (url.startsWith('blob:')) {
      setScreenshotFiles(prev => {
        const blobUrls = screenshotPreviews.filter(s => s.startsWith('blob:'));
        const blobIndex = blobUrls.indexOf(url);
        return prev.filter((_, i) => i !== blobIndex);
      });
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, productId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file, productId, "img");
      const product = products.find((p) => p.id === productId);
      const newImages = [...(product?.images || []), url];
      await supabase.from("products").update({ images: newImages }).eq("id", productId);
      toast.success("Image uploaded");
      fetchProducts();
    } catch {
      toast.error("Upload failed");
    }
    setUploading(false);
  };

  const inputClass = "px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Products</h1>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4" /> Add Product
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="admin-card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground">
              {editing ? "Edit Product" : "New Product"}
            </h3>
            <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input placeholder="Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
              <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass} />
            </div>

            {/* Product Type Toggle */}
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-foreground">Product Type:</label>
              <div className="flex rounded-full border border-border overflow-hidden">
                <button type="button" onClick={() => setForm({ ...form, product_type: "paid" })}
                  className={`px-4 py-1.5 text-sm font-medium transition-colors ${form.product_type === 'paid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  Paid
                </button>
                <button type="button" onClick={() => setForm({ ...form, product_type: "free" })}
                  className={`px-4 py-1.5 text-sm font-medium transition-colors ${form.product_type === 'free' ? 'bg-emerald-500 text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  Free
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {form.product_type === 'paid' && (
                <input placeholder="Price (USD) *" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
              )}
              <input placeholder="Demo URL" value={form.demo_url} onChange={(e) => setForm({ ...form, demo_url: e.target.value })} className={inputClass} />
              <input placeholder="Download Link" value={form.download_link} onChange={(e) => setForm({ ...form, download_link: e.target.value })} className={inputClass} />
            </div>

            <textarea placeholder="Short Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className={`w-full ${inputClass} resize-none`} />
            <textarea placeholder="Long Description (detailed product info)" value={form.long_description} onChange={(e) => setForm({ ...form, long_description: e.target.value })} rows={5} className={`w-full ${inputClass} resize-none`} />

            {/* Thumbnail */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Thumbnail</label>
              <div className="flex items-center gap-4">
                {thumbnailPreview ? (
                  <div className="relative w-32 h-20 rounded-lg overflow-hidden bg-muted">
                    <img src={thumbnailPreview} alt="Thumb" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => { setThumbnailPreview(null); setThumbnailFile(null); }}
                      className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-border text-muted-foreground text-sm cursor-pointer hover:border-primary/50">
                    <Upload className="h-4 w-4" /> Upload Thumbnail
                    <input type="file" accept="image/*" className="hidden" onChange={handleThumbnailSelect} />
                  </label>
                )}
              </div>
            </div>

            {/* Screenshots */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Screenshots (max 3)</label>
              <div className="flex flex-wrap gap-3">
                {screenshotPreviews.map((url, i) => (
                  <div key={i} className="relative w-28 h-20 rounded-lg overflow-hidden bg-muted">
                    <img src={url} alt={`SS ${i + 1}`} className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeScreenshot(i)}
                      className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {screenshotPreviews.length < 3 && (
                  <label className="flex items-center justify-center w-28 h-20 rounded-lg border border-dashed border-border text-muted-foreground cursor-pointer hover:border-primary/50">
                    <Image className="h-5 w-5" />
                    <input type="file" accept="image/*" className="hidden" onChange={handleScreenshotsSelect} multiple />
                  </label>
                )}
              </div>
            </div>

            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving..." : editing ? "Update" : "Create"}
            </Button>
          </form>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No products yet.</p>
      ) : (
        <div className="admin-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-3 text-muted-foreground font-medium">Title</th>
                <th className="pb-3 text-muted-foreground font-medium">Type</th>
                <th className="pb-3 text-muted-foreground font-medium">Price</th>
                <th className="pb-3 text-muted-foreground font-medium">Category</th>
                <th className="pb-3 text-muted-foreground font-medium">Images</th>
                <th className="pb-3 text-muted-foreground font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-border/50">
                  <td className="py-3 text-foreground font-medium">{p.title}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.product_type === 'free' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-primary/20 text-primary'}`}>
                      {p.product_type || 'paid'}
                    </span>
                  </td>
                  <td className="py-3 font-mono text-primary">{p.product_type === 'free' ? 'Free' : `$${p.price}`}</td>
                  <td className="py-3 text-muted-foreground">{p.category || "—"}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{(p.images?.length || 0) + (p.screenshots?.length || 0) + (p.thumbnail ? 1 : 0)}</span>
                      <label className="text-xs text-primary cursor-pointer hover:underline">
                        Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, p.id)} disabled={uploading} />
                      </label>
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <button onClick={() => handleEdit(p)} className="text-muted-foreground hover:text-primary mr-3">
                      <Pencil className="h-4 w-4 inline" />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
