import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { Users, FileText, CheckCircle, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
  const total = MOCK_APPLICATIONS.length;
  const finalized = MOCK_APPLICATIONS.filter((a) => a.status === "finalized").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">System overview and management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: "Total Users", value: "524", icon: Users, color: "text-primary" },
          { title: "Applications", value: total.toString(), icon: FileText, color: "text-info" },
          { title: "Finalized", value: finalized.toString(), icon: CheckCircle, color: "text-success" },
          { title: "Avg. Processing", value: "42 days", icon: BarChart3, color: "text-warning" },
        ].map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: "Application EC-2024-001 submitted", time: "2 hours ago", type: "info" },
                { action: "User 'rajesh' registered", time: "5 hours ago", type: "success" },
                { action: "MoM finalized for EC-2024-005", time: "1 day ago", type: "success" },
                { action: "Essential docs sought for EC-2024-004", time: "2 days ago", type: "warning" },
                { action: "New sector 'Coastal Regulation' added", time: "3 days ago", type: "info" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                  <span className="text-sm text-foreground">{item.action}</span>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Applications by Status</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["draft", "submitted", "under_scrutiny", "essential_docs_sought", "referred", "mom_generated", "finalized"].map((status) => {
                const count = MOCK_APPLICATIONS.filter((a) => a.status === status).length;
                const pct = total > 0 ? (count / total) * 100 : 0;
                return (
                  <div key={status} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground capitalize">{status.replace(/_/g, " ")}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
