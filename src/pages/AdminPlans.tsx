import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Plan {
  id: string;
  title: string;
  price: number;
  features: string[] | null;
  is_popular: boolean | null;
}

export default function AdminPlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Plan | null>(null);
  const [form, setForm] = useState({
    title: "",
    price: "",
    features: [] as string[],
    is_popular: false,
    newFeature: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchPlans = async () => {
    const { data } = await supabase.from("pricing_plans").select("*").order("price", { ascending: true });
    if (data) setPlans(data as Plan[]);
    setLoading(false);
  };

  useEffect(() => { fetchPlans(); }, []);

  const resetForm = () => {
    setForm({ title: "", price: "", features: [], is_popular: false, newFeature: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (p: Plan) => {
    setEditing(p);
    setForm({
      title: p.title,
      price: String(p.price),
      features: p.features || [],
      is_popular: !!p.is_popular,
      newFeature: ""
    });
    setShowForm(true);
  };

  const addFeature = () => {
    if (!form.newFeature.trim()) return;
    setForm({ ...form, features: [...form.features, form.newFeature.trim()], newFeature: "" });
  };

  const removeFeature = (index: number) => {
    setForm({ ...form, features: form.features.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.price) {
      toast.error("Title and Price are required");
      return;
    }

    setSubmitting(true);
    const data = {
      title: form.title,
      price: parseFloat(form.price),
      features: form.features,
      is_popular: form.is_popular,
    };

    if (editing) {
      const { error } = await supabase.from("pricing_plans").update(data as any).eq("id", editing.id);
      if (error) { toast.error("Failed to update"); setSubmitting(false); return; }
    } else {
      const { error } = await supabase.from("pricing_plans").insert(data as any);
      if (error) { toast.error("Failed to create"); setSubmitting(false); return; }
    }

    toast.success(editing ? "Plan updated" : "Plan created");
    resetForm();
    fetchPlans();
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this plan?")) return;
    await supabase.from("pricing_plans").delete().eq("id", id);
    toast.success("Plan deleted");
    fetchPlans();
  };

  const inputClass = "px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Pricing Plans</h1>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Plan
        </Button>
      </div>

      {showForm && (
        <div className="admin-card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold text-foreground">{editing ? "Edit Plan" : "New Plan"}</h3>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Plan Title</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="e.g. Professional"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Price (USD)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="249"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_popular"
                    checked={form.is_popular}
                    onChange={(e) => setForm({ ...form, is_popular: e.target.checked })}
                    className="w-5 h-5 rounded border-border bg-card/50 text-primary focus:ring-primary"
                  />
                  <label htmlFor="is_popular" className="text-sm text-foreground cursor-pointer select-none">
                    Mark as Most Popular
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Features</label>
                  <div className="flex gap-2 mb-3">
                    <input
                      value={form.newFeature}
                      onChange={(e) => setForm({ ...form, newFeature: e.target.value })}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                      className={inputClass + " flex-1"}
                      placeholder="Add a feature..."
                    />
                    <Button type="button" onClick={addFeature}>Add</Button>
                  </div>
                  <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                    {form.features.map((feature, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-primary/5 border border-primary/10">
                        <span className="text-sm text-foreground">{feature}</span>
                        <button type="button" onClick={() => removeFeature(index)} className="text-destructive hover:text-destructive/80">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {form.features.length === 0 && (
                      <p className="text-xs text-muted-foreground italic text-center py-4">No features added yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : editing ? "Update Plan" : "Create Plan"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 glass animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p.id} className={`admin-card relative ${p.is_popular ? "ring-2 ring-primary bg-primary/5" : ""}`}>
              {p.is_popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Popular
                </div>
              )}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-display font-bold text-foreground">{p.title}</h3>
                  <p className="text-2xl font-bold text-primary">${p.price}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(p)} className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <ul className="space-y-2">
                {p.features?.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="h-3 w-3 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
