import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface PaymentMethod {
  id: string;
  name: string;
  address: string;
  icon_url: string | null;
  is_active: boolean;
}

export default function AdminPaymentMethods() {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PaymentMethod | null>(null);
  const [form, setForm] = useState({ name: "", address: "", is_active: true });
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchMethods = async () => {
    const { data } = await supabase.from("payment_methods").select("*").order("created_at");
    if (data) setMethods(data);
    setLoading(false);
  };

  useEffect(() => { fetchMethods(); }, []);

  const resetForm = () => {
    setForm({ name: "", address: "", is_active: true });
    setEditing(null);
    setShowForm(false);
    setIconFile(null);
    setIconPreview(null);
  };

  const handleEdit = (m: PaymentMethod) => {
    setEditing(m);
    setForm({ name: m.name, address: m.address, is_active: m.is_active });
    setIconPreview(m.icon_url);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.address) {
      toast.error("Name and address are required");
      return;
    }
    setSubmitting(true);

    let icon_url = editing?.icon_url || null;

    if (iconFile) {
      const ext = iconFile.name.split(".").pop();
      const path = `payment-icons/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("site-assets").upload(path, iconFile);
      if (!error) {
        const { data } = supabase.storage.from("site-assets").getPublicUrl(path);
        icon_url = data.publicUrl;
      }
    }

    const data = { name: form.name, address: form.address, icon_url, is_active: form.is_active };

    if (editing) {
      const { error } = await supabase.from("payment_methods").update(data).eq("id", editing.id);
      if (error) { toast.error("Failed to update"); setSubmitting(false); return; }
      toast.success("Payment method updated");
    } else {
      const { error } = await supabase.from("payment_methods").insert(data);
      if (error) { toast.error("Failed to create"); setSubmitting(false); return; }
      toast.success("Payment method created");
    }

    resetForm();
    fetchMethods();
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this payment method?")) return;
    await supabase.from("payment_methods").delete().eq("id", id);
    toast.success("Deleted");
    fetchMethods();
  };

  const inputClass = "px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Payment Methods</h1>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4" /> Add Method
        </Button>
      </div>

      {showForm && (
        <div className="admin-card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground">{editing ? "Edit" : "New"} Payment Method</h3>
            <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input placeholder="Method Name (e.g. bKash, PayPal) *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
              <input placeholder="Payment Address / Number *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputClass} />
            </div>

            <div className="flex items-center gap-4">
              {iconPreview ? (
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                  <img src={iconPreview} alt="Icon" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => { setIconPreview(null); setIconFile(null); }}
                    className="absolute top-0 right-0 bg-background/80 rounded-full p-0.5">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border text-muted-foreground text-sm cursor-pointer hover:border-primary/50">
                  <Upload className="h-4 w-4" /> Icon
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) { setIconFile(f); setIconPreview(URL.createObjectURL(f)); }
                  }} />
                </label>
              )}

              <label className="flex items-center gap-2 text-sm text-foreground">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded" />
                Active
              </label>
            </div>

            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving..." : editing ? "Update" : "Create"}
            </Button>
          </form>
        </div>
      )}

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : methods.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No payment methods yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {methods.map((m) => (
            <div key={m.id} className={`admin-card flex items-start gap-4 ${!m.is_active ? 'opacity-50' : ''}`}>
              {m.icon_url && <img src={m.icon_url} alt={m.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground">{m.name}</h3>
                <p className="text-sm text-muted-foreground font-mono truncate">{m.address}</p>
                {!m.is_active && <span className="text-xs text-muted-foreground">Inactive</span>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(m)} className="text-muted-foreground hover:text-primary"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(m.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
