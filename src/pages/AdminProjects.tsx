import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Upload, Image as ImageIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_tags: string[] | null;
  demo_url: string | null;
  github_url: string | null;
  thumbnail: string | null;
}

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", tech_tags: "", demo_url: "", github_url: "",
  });
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchProjects = async () => {
    const { data } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
    if (data) setProjects(data as Project[]);
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, []);

  const resetForm = () => {
    setForm({ title: "", description: "", tech_tags: "", demo_url: "", github_url: "" });
    setEditing(null);
    setShowForm(false);
    setThumbnailPreview(null);
    setThumbnailFile(null);
  };

  const handleEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description || "",
      tech_tags: (p.tech_tags || []).join(", "),
      demo_url: p.demo_url || "",
      github_url: p.github_url || "",
    });
    setThumbnailPreview(p.thumbnail || null);
    setShowForm(true);
  };

  const uploadFile = async (file: File, projectId: string): Promise<string> => {
    const ext = file.name.split(".").pop();
    const path = `${projectId}/thumb-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("project-images").upload(path, file);
    if (error) throw error;
    const { data: urlData } = supabase.storage.from("project-images").getPublicUrl(path);
    return urlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) { toast.error("Title is required"); return; }

    setSubmitting(true);
    const data = {
      title: form.title,
      description: form.description || null,
      tech_tags: form.tech_tags ? form.tech_tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      demo_url: form.demo_url || null,
      github_url: form.github_url || null,
    };

    let projectId = editing?.id;

    if (editing) {
      const { error } = await supabase.from("projects").update(data as any).eq("id", editing.id);
      if (error) { toast.error("Failed to update"); setSubmitting(false); return; }
    } else {
      const { data: newProject, error } = await supabase.from("projects").insert(data as any).select("id").single();
      if (error || !newProject) { toast.error("Failed to create"); setSubmitting(false); return; }
      projectId = newProject.id;
    }

    if (thumbnailFile && projectId) {
      try {
        const url = await uploadFile(thumbnailFile, projectId);
        await supabase.from("projects").update({ thumbnail: url }).eq("id", projectId);
      } catch { toast.error("Thumbnail upload failed"); }
    }

    toast.success(editing ? "Project updated" : "Project created");
    resetForm();
    fetchProjects();
    setSubmitting(false);
  };

  const handleThumbnailSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailFile(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await supabase.from("projects").delete().eq("id", id);
    toast.success("Project deleted");
    fetchProjects();
  };

  const inputClass = "px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Projects</h1>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Project
        </Button>
      </div>

      {showForm && (
        <div className="admin-card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold text-foreground">{editing ? "Edit Project" : "New Project"}</h3>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Title</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="E-commerce App"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className={inputClass + " w-full min-h-[100px] resize-none"}
                    placeholder="Short summary of the project..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Tech Tags (comma separated)</label>
                  <input
                    value={form.tech_tags}
                    onChange={(e) => setForm({ ...form, tech_tags: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="React, Django, Tailwind"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Thumbnail</label>
                  <div className="flex flex-col gap-4">
                    {thumbnailPreview ? (
                      <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                        <img src={thumbnailPreview} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => { setThumbnailPreview(null); setThumbnailFile(null); }}
                          className="absolute top-2 right-2 p-1 rounded-full bg-destructive text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="aspect-video flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors bg-card/50">
                        <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="text-xs text-muted-foreground text-center px-4">Click to upload project thumbnail</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleThumbnailSelect} />
                      </label>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">Demo URL</label>
                  <input
                    value={form.demo_url}
                    onChange={(e) => setForm({ ...form, demo_url: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="https://demo.example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-1">GitHub URL</label>
                  <input
                    value={form.github_url}
                    onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                    className={inputClass + " w-full"}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : editing ? "Update Project" : "Create Project"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-48 glass animate-pulse rounded-xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No projects yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="admin-card group overflow-hidden">
              <div className="aspect-video bg-muted relative overflow-hidden mb-4 rounded-lg">
                {p.thumbnail ? (
                  <img src={p.thumbnail} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <ImageIcon className="h-10 w-10 opacity-20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(p)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <h3 className="font-display font-bold text-foreground mb-1">{p.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{p.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
