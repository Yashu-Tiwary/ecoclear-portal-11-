import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ScrutinyQueue() {
  const apps = MOCK_APPLICATIONS.filter((a) => ["submitted", "under_scrutiny", "essential_docs_sought"].includes(a.status));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Applications Queue</h1>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">ID</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Project</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Proponent</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Sector</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <Link to={`/scrutiny/review/${app.id}`} className="text-sm font-medium text-primary hover:underline">{app.id}</Link>
                  </td>
                  <td className="p-4 text-sm text-foreground">{app.projectName}</td>
                  <td className="p-4 text-sm text-muted-foreground">{app.proponentName}</td>
                  <td className="p-4 text-sm text-muted-foreground">{app.sector}</td>
                  <td className="p-4"><StatusBadge status={app.status} /></td>
                  <td className="p-4 text-sm text-muted-foreground">{app.submittedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
