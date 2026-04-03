import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Package } from "lucide-react";

interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  items: any;
  total: number;
  created_at: string;
  transaction_id: string | null;
  status: string | null;
  payment_method_id: string | null;
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/20 text-amber-400",
  approved: "bg-emerald-500/20 text-emerald-400",
  completed: "bg-primary/20 text-primary",
};

const statusIcons: Record<string, any> = {
  pending: Clock,
  approved: CheckCircle,
  completed: Package,
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setOrders(data as Order[]);
        setLoading(false);
      });
  }, []);

  const updateStatus = async (orderId: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status } as any).eq("id", orderId);
    if (error) {
      toast.error("Failed to update status");
      return;
    }
    toast.success(`Order ${status}`);
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-foreground mb-6">Orders</h1>

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const status = o.status || 'pending';
            const StatusIcon = statusIcons[status] || Clock;
            return (
              <div key={o.id} className="admin-card">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-foreground">{o.customer_name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${statusColors[status]}`}>
                        <StatusIcon className="h-3 w-3" />
                        {status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{o.customer_email}</p>
                    {o.customer_phone && <p className="text-sm text-muted-foreground">{o.customer_phone}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-primary font-bold text-lg">${o.total}</p>
                    <p className="text-xs text-muted-foreground font-mono">{new Date(o.created_at).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Items */}
                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Items:</p>
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(o.items) && o.items.map((item: any, idx: number) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded bg-muted text-foreground">
                        {item.title} × {item.qty}
                      </span>
                    ))}
                  </div>
                </div>

                {o.transaction_id && (
                  <p className="text-xs text-muted-foreground mb-3">
                    Transaction ID: <span className="font-mono text-foreground">{o.transaction_id}</span>
                  </p>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  {status === 'pending' && (
                    <Button size="sm" onClick={() => updateStatus(o.id, 'approved')}>
                      Approve
                    </Button>
                  )}
                  {status === 'approved' && (
                    <Button size="sm" onClick={() => updateStatus(o.id, 'completed')}>
                      Mark Complete
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
