import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

export default function MomQueue() {
  const apps = MOCK_APPLICATIONS.filter((a) => ["referred", "mom_generated", "finalized"].includes(a.status));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Meeting Queue</h1>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">ID</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Project</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Sector</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-sm font-medium text-foreground">{app.id}</td>
                  <td className="p-4 text-sm text-foreground">{app.projectName}</td>
                  <td className="p-4 text-sm text-muted-foreground">{app.sector}</td>
                  <td className="p-4"><StatusBadge status={app.status} /></td>
                  <td className="p-4">
                    <Link to={`/mom/editor/${app.id}`} className="text-sm text-primary hover:underline font-medium">
                      {app.momLocked ? "View MoM" : "Edit"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
