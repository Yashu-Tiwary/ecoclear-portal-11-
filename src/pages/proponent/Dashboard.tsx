import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { FileText, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ProponentDashboard() {
  const { user } = useAuth();
  const apps = MOCK_APPLICATIONS.filter((a) => a.proponentId === user?.id);
  const submitted = apps.filter((a) => a.status !== "draft").length;
  const pending = apps.filter((a) => !["finalized", "draft"].includes(a.status)).length;
  const finalized = apps.filter((a) => a.status === "finalized").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Your Environmental Clearance dashboard</p>
        </div>
        <Link to="/dashboard/new">
          <Button>New Application</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: "Total Applications", value: apps.length, icon: FileText, color: "text-primary" },
          { title: "Submitted", value: submitted, icon: Clock, color: "text-info" },
          { title: "In Progress", value: pending, icon: AlertTriangle, color: "text-warning" },
          { title: "Finalized", value: finalized, icon: CheckCircle, color: "text-success" },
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

      <Card>
        <CardHeader>
          <CardTitle>Recent Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {apps.slice(0, 5).map((app) => (
              <Link
                key={app.id}
                to={`/dashboard/applications/${app.id}`}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{app.projectName}</p>
                  <p className="text-sm text-muted-foreground">{app.id} • {app.sector}</p>
                </div>
                <StatusBadge status={app.status} />
              </Link>
            ))}
            {apps.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No applications yet. Create your first application!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
