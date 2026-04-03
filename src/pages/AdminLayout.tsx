import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, FolderKanban, ShoppingBag, Settings, LogOut, CreditCard, Menu, X, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const sidebarLinks = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Projects", path: "/admin/projects", icon: FolderKanban },
  { label: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { label: "Plans", path: "/admin/plans", icon: Package },
  { label: "Payments", path: "/admin/payments", icon: CreditCard },
  { label: "Settings", path: "/admin/settings", icon: Settings },
  { label: "Account", path: "/admin/account", icon: User },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ products: 0, projects: 0, orders: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      supabase.from("products").select("id", { count: "exact", head: true }),
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("orders").select("id", { count: "exact", head: true }),
    ]).then(([p, pr, o]) => {
      setCounts({
        products: p.count || 0,
        projects: pr.count || 0,
        orders: o.count || 0,
      });
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const isExact = (path: string) => location.pathname === path;

  // Close sidebar on navigation (for mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card/30">
        <h2 className="font-display font-bold text-lg text-foreground">Admin Panel</h2>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2">
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile Only) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 border-r border-border bg-card/30 flex flex-col z-50 transform transition-transform duration-300 md:relative md:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 hidden md:block">
          <h2 className="font-display font-bold text-lg text-foreground">Admin Panel</h2>
        </div>
        <nav className="flex-1 px-3 space-y-1 mt-4 md:mt-0">
          {sidebarLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isExact(link.path)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-3">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive transition-colors w-full"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        {location.pathname === "/admin" ? (
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 text-center md:text-left">Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center md:text-left">
              <div className="admin-card">
                <p className="text-muted-foreground text-sm">Products</p>
                <p className="text-3xl font-mono font-bold text-primary mt-1">{counts.products}</p>
              </div>
              <div className="admin-card">
                <p className="text-muted-foreground text-sm">Projects</p>
                <p className="text-3xl font-mono font-bold text-primary mt-1">{counts.projects}</p>
              </div>
              <div className="admin-card">
                <p className="text-muted-foreground text-sm">Orders</p>
                <p className="text-3xl font-mono font-bold text-primary mt-1">{counts.orders}</p>
              </div>
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}
