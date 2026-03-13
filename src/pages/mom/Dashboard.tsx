import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { BookOpen, FilePen, CheckCircle } from "lucide-react";

export default function MomDashboard() {
  const apps = MOCK_APPLICATIONS.filter((a) => ["referred", "mom_generated", "finalized"].includes(a.status));
  const referred = apps.filter((a) => a.status === "referred").length;
  const generated = apps.filter((a) => a.status === "mom_generated").length;
  const finalized = apps.filter((a) => a.status === "finalized").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">MoM Team Dashboard</h1>
        <p className="text-muted-foreground">Manage meeting gists and Minutes of Meeting</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Referred", value: referred, icon: BookOpen, color: "text-primary" },
          { title: "MoM Generated", value: generated, icon: FilePen, color: "text-warning" },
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
        <CardHeader><CardTitle>Meeting Queue</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {apps.map((app) => (
              <Link
                key={app.id}
                to={`/mom/editor/${app.id}`}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{app.projectName}</p>
                  <p className="text-sm text-muted-foreground">{app.id} • {app.sector}</p>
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
