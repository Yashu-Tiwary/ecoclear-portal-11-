import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { ClipboardList, Eye, CheckCircle, AlertTriangle } from "lucide-react";

export default function ScrutinyDashboard() {
  const apps = MOCK_APPLICATIONS.filter((a) => ["submitted", "under_scrutiny", "essential_docs_sought"].includes(a.status));
  const submitted = apps.filter((a) => a.status === "submitted").length;
  const underReview = apps.filter((a) => a.status === "under_scrutiny").length;
  const docsNeeded = apps.filter((a) => a.status === "essential_docs_sought").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Scrutiny Dashboard</h1>
        <p className="text-muted-foreground">Review and verify submitted applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Awaiting Review", value: submitted, icon: ClipboardList, color: "text-info" },
          { title: "Under Scrutiny", value: underReview, icon: Eye, color: "text-warning" },
          { title: "Docs Sought", value: docsNeeded, icon: AlertTriangle, color: "text-destructive" },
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
        <CardHeader><CardTitle>Applications Queue</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {apps.map((app) => (
              <Link
                key={app.id}
                to={`/scrutiny/review/${app.id}`}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{app.projectName}</p>
                  <p className="text-sm text-muted-foreground">{app.id} • {app.proponentName} • {app.sector}</p>
                </div>
                <StatusBadge status={app.status} />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
