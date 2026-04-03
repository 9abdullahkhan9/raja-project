import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

interface Skill {
  id?: string;
  name: string;
  level: number;
  label: string;
}

interface AboutStat {
  id?: string;
  label: string;
  value: string;
}

export default function AdminSettings() {
  const [form, setForm] = useState({
    site_title: "",
    hero_name: "",
    hero_tagline: "",
    hero_cta_primary: "",
    hero_cta_secondary: "",
    logo_url: "",
    github_url: "",
    linkedin_url: "",
    twitter_url: "",
    email: "",
    oxapay_api_key: "",
    oxapay_sandbox: true,
    telegram_username: "",
    whatsapp_number: "",
    smtp_host: "",
    smtp_port: "587",
    smtp_user: "",
    smtp_pass: "",
    smtp_from_name: "",
    smtp_from_email: "",
  });
  const [skills, setSkills] = useState<Skill[]>([]);
  const [aboutStats, setAboutStats] = useState<AboutStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [showTestModal, setShowTestModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { data: settings } = await supabase.from("site_settings").select("*").eq("id", 1).single();
      const { data: skillsData } = await supabase.from("skills").select("*").order("level", { ascending: false });
      const { data: statsData } = await supabase.from("about_stats").select("*").order("created_at", { ascending: true });

      if (settings) {
        setForm({
          site_title: settings.site_title || "",
          hero_name: settings.hero_name || "",
          hero_tagline: settings.hero_tagline || "",
          hero_cta_primary: settings.hero_cta_primary || "",
          hero_cta_secondary: settings.hero_cta_secondary || "",
          logo_url: settings.logo_url || "",
          github_url: settings.github_url || "",
          linkedin_url: settings.linkedin_url || "",
          twitter_url: settings.twitter_url || "",
          email: settings.email || "",
          oxapay_api_key: settings.oxapay_api_key || "",
          oxapay_sandbox: settings.oxapay_sandbox ?? true,
          telegram_username: settings.telegram_username || "",
          whatsapp_number: settings.whatsapp_number || "",
          smtp_host: settings.smtp_host || "",
          smtp_port: String(settings.smtp_port || "587"),
          smtp_user: settings.smtp_user || "",
          smtp_pass: settings.smtp_pass || "",
          smtp_from_name: settings.smtp_from_name || "",
          smtp_from_email: settings.smtp_from_email || "",
        });
      }
      if (skillsData) setSkills(skillsData);
      if (statsData) setAboutStats(statsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      // Save settings
      const { error: settingsError } = await supabase
        .from("site_settings")
        .update({
          site_title: form.site_title || null,
          hero_name: form.hero_name || null,
          hero_tagline: form.hero_tagline || null,
          hero_cta_primary: form.hero_cta_primary || null,
          hero_cta_secondary: form.hero_cta_secondary || null,
          logo_url: form.logo_url || null,
          github_url: form.github_url || null,
          linkedin_url: form.linkedin_url || null,
          twitter_url: form.twitter_url || null,
          email: form.email || null,
          oxapay_api_key: form.oxapay_api_key || null,
          oxapay_sandbox: form.oxapay_sandbox,
          telegram_username: form.telegram_username || null,
          whatsapp_number: form.whatsapp_number || null,
          smtp_host: form.smtp_host || null,
          smtp_port: parseInt(form.smtp_port) || null,
          smtp_user: form.smtp_user || null,
          smtp_pass: form.smtp_pass || null,
          smtp_from_name: form.smtp_from_name || null,
          smtp_from_email: form.smtp_from_email || null,
        })
        .eq("id", 1);

      if (settingsError) throw settingsError;

      // Save skills (This is a bit more complex, we'll just delete and re-insert for simplicity in this demo)
      await supabase.from("skills").delete().neq("id", "00000000-0000-0000-0000-000000000000"); // Delete all
      if (skills.length > 0) {
        const skillsToInsert = skills.map(({ id, ...rest }) => rest);
        const { error: skillsError } = await supabase.from("skills").insert(skillsToInsert);
        if (skillsError) throw skillsError;
      }

      // Save stats
      await supabase.from("about_stats").delete().neq("id", "00000000-0000-0000-0000-000000000000"); // Delete all
      if (aboutStats.length > 0) {
        const statsToInsert = aboutStats.map(({ id, ...rest }) => rest);
        const { error: statsError } = await supabase.from("about_stats").insert(statsToInsert);
        if (statsError) throw statsError;
      }

      toast.success("All settings saved!");
    } catch (error: any) {
      console.error("Save Error:", error);
      toast.error(`Failed to save: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => setSkills([...skills, { name: "", level: 50, label: "Proficient" }]);
  const removeSkill = (index: number) => setSkills(skills.filter((_, i) => i !== index));
  const updateSkill = (index: number, field: keyof Skill, value: any) => {
    const newSkills = [...skills];
    newSkills[index] = { ...newSkills[index], [field]: value };
    setSkills(newSkills);
  };

  const addStat = () => setAboutStats([...aboutStats, { label: "", value: "" }]);
  const removeStat = (index: number) => setAboutStats(aboutStats.filter((_, i) => i !== index));
  const updateStat = (index: number, field: keyof AboutStat, value: string) => {
    const newStats = [...aboutStats];
    newStats[index] = { ...newStats[index], [field]: value };
    setAboutStats(newStats);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `logo-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("site-assets").upload(path, file);
      if (error) throw error;
      const { data: urlData } = supabase.storage.from("site-assets").getPublicUrl(path);
      setForm({ ...form, logo_url: urlData.publicUrl });
      toast.success("Logo uploaded!");
    } catch (error: any) {
      toast.error(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleTestEmail = async () => {
    if (!testEmail) {
      toast.error("Please enter a test email address");
      return;
    }
    setTestingEmail(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-email", {
        body: {
          to: testEmail,
          subject: "SMTP Test Email - Centralized",
          html: `<h3>Configuration Success!</h3><p>Your SMTP settings are working correctly.</p><p>Sent at: ${new Date().toLocaleString()}</p>`,
        },
      });

      if (error || !data?.success) {
        toast.error(`SMTP Test Failed: ${error?.message || data?.error || "Unknown error"}`);
      } else {
        toast.success("Test email sent! Please check your inbox.");
        setShowTestModal(false);
      }
    } catch (err: any) {
      toast.error(`Error: ${err.message}`);
    }
    setTestingEmail(false);
  };

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-foreground mb-6">Settings</h1>

      <form onSubmit={handleSave} className="space-y-8 max-w-2xl">
        {/* General */}
        <section className="admin-card space-y-4">
          <h3 className="font-display font-semibold text-foreground mb-2">General</h3>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Site Title</label>
            <input
              value={form.site_title}
              onChange={(e) => setForm({ ...form, site_title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Logo</label>
            <div className="flex items-center gap-4">
              {form.logo_url && <img src={form.logo_url} alt="Logo" className="h-12 w-12 rounded-full object-cover" />}
              <label className="px-4 py-2 rounded-lg glass text-sm text-primary cursor-pointer hover:bg-primary/5">
                {uploading ? "Uploading..." : "Upload Logo"}
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploading} />
              </label>
            </div>
          </div>
        </section>

        {/* Hero */}
        <section className="admin-card space-y-4">
          <h3 className="font-display font-semibold text-foreground mb-2">Hero Section</h3>
          {[
            { label: "Name", key: "hero_name" },
            { label: "Tagline", key: "hero_tagline" },
            { label: "Primary CTA", key: "hero_cta_primary" },
            { label: "Secondary CTA", key: "hero_cta_secondary" },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm text-muted-foreground mb-1">{field.label}</label>
              <input
                value={String(form[field.key as keyof typeof form] || "")}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          ))}
        </section>

        {/* Skills */}
        <section className="admin-card space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-semibold text-foreground">Skills</h3>
            <button type="button" onClick={addSkill} className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={i} className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-xs text-muted-foreground mb-1">Name</label>
                  <input
                    value={skill.name}
                    onChange={(e) => updateSkill(i, "name", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass border-border bg-card/50 text-foreground text-sm"
                  />
                </div>
                <div className="w-24">
                  <label className="block text-xs text-muted-foreground mb-1">Level (%)</label>
                  <input
                    type="number"
                    value={skill.level}
                    onChange={(e) => updateSkill(i, "level", parseInt(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg glass border-border bg-card/50 text-foreground text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-muted-foreground mb-1">Label</label>
                  <input
                    value={skill.label}
                    onChange={(e) => updateSkill(i, "label", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass border-border bg-card/50 text-foreground text-sm"
                  />
                </div>
                <button type="button" onClick={() => removeSkill(i)} className="p-2.5 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* About Stats */}
        <section className="admin-card space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-semibold text-foreground">About Stats</h3>
            <button type="button" onClick={addStat} className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-4">
            {aboutStats.map((stat, i) => (
              <div key={i} className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-xs text-muted-foreground mb-1">Label</label>
                  <input
                    value={stat.label}
                    onChange={(e) => updateStat(i, "label", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass border-border bg-card/50 text-foreground text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-muted-foreground mb-1">Value</label>
                  <input
                    value={stat.value}
                    onChange={(e) => updateStat(i, "value", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass border-border bg-card/50 text-foreground text-sm"
                  />
                </div>
                <button type="button" onClick={() => removeStat(i)} className="p-2.5 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Social Links */}
        <section className="admin-card space-y-4">
          <h3 className="font-display font-semibold text-foreground mb-2">Social Links</h3>
          {[
            { label: "GitHub URL", key: "github_url" },
            { label: "LinkedIn URL", key: "linkedin_url" },
            { label: "Twitter URL", key: "twitter_url" },
            { label: "Email", key: "email" },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm text-muted-foreground mb-1">{field.label}</label>
              <input
                value={String(form[field.key as keyof typeof form] || "")}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          ))}
          <div className="pt-2">
            <h4 className="text-sm font-semibold text-foreground mb-3 border-b border-border pb-2">Direct Contact</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Telegram Username (e.g. @username)</label>
                <input
                  value={form.telegram_username}
                  onChange={(e) => setForm({ ...form, telegram_username: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="@yourusername"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-1">WhatsApp Number</label>
                <input
                  value={form.whatsapp_number}
                  onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="+1234567890"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Payments */}
        <section className="admin-card space-y-4">
          <h3 className="font-display font-semibold text-foreground mb-2">Payment Settings</h3>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">OxaPay API Key (Merchant)</label>
            <input
              value={form.oxapay_api_key}
              onChange={(e) => setForm({ ...form, oxapay_api_key: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Your Merchant API Key"
            />
            <p className="text-xs text-muted-foreground mt-1">If enabled, users will pay with Cryptocurrency via OxaPay Gateway.</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="sandbox_mode"
              checked={form.oxapay_sandbox}
              onChange={(e) => setForm({ ...form, oxapay_sandbox: e.target.checked })}
              className="w-5 h-5 rounded border-border bg-card/50 text-primary focus:ring-primary"
            />
            <label htmlFor="sandbox_mode" className="text-sm text-foreground cursor-pointer select-none">
              Enable Sandbox (Test Mode)
            </label>
          </div>
          <p className="text-xs text-muted-foreground -mt-2">When Sandbox is enabled, payments will not use real funds. Turn this off for production.</p>
        </section>

        {/* Email/SMTP */}
        <section className="admin-card space-y-4">
          <h3 className="font-display font-semibold text-foreground mb-2">Email (SMTP) Settings</h3>
          <p className="text-xs text-muted-foreground">Configure your SMTP settings (e.g., Gmail with App Password) to send order confirmation emails.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">SMTP Host</label>
              <input
                value={form.smtp_host}
                onChange={(e) => setForm({ ...form, smtp_host: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="smtp.gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">SMTP Port</label>
              <input
                value={form.smtp_port}
                onChange={(e) => setForm({ ...form, smtp_port: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="587"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">SMTP User / Email</label>
              <input
                value={form.smtp_user}
                onChange={(e) => setForm({ ...form, smtp_user: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="yourname@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">SMTP Password / App Password</label>
              <input
                type="password"
                value={form.smtp_pass}
                onChange={(e) => setForm({ ...form, smtp_pass: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="xxxx xxxx xxxx xxxx"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">From Name</label>
              <input
                value={form.smtp_from_name}
                onChange={(e) => setForm({ ...form, smtp_from_name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Digital Canvas"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">From Email</label>
              <input
                value={form.smtp_from_email}
                onChange={(e) => setForm({ ...form, smtp_from_email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="no-reply@yourdomain.com"
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-cyan disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
          
          <button
            type="button"
            onClick={() => setShowTestModal(true)}
            className="px-8 py-3 rounded-lg glass border-border bg-card/50 text-foreground font-semibold text-sm hover:bg-primary/10 transition-colors"
          >
            Test Email Server
          </button>
        </div>

        {/* Test Email Modal */}
        {showTestModal && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <div className="admin-card max-w-md w-full p-8 space-y-4">
              <h3 className="text-xl font-display font-bold">Email Configuration Test</h3>
              <p className="text-sm text-muted-foreground">Enter an email address to receive a test message and verify your SMTP settings.</p>
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="test@example.com"
                className="w-full px-4 py-2.5 rounded-lg glass border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleTestEmail}
                  disabled={testingEmail}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {testingEmail ? "Sending..." : "Send Test"}
                </button>
                <button
                  onClick={() => setShowTestModal(false)}
                  className="px-4 py-2.5 rounded-lg glass border-border text-foreground font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
