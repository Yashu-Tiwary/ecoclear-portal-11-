import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Search } from "lucide-react";

export default function MyApplications() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const apps = MOCK_APPLICATIONS.filter(
    (a) => a.proponentId === user?.id &&
    (a.projectName.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search applications..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>
      <div className="grid gap-4">
        {apps.map((app) => (
          <Link key={app.id} to={`/dashboard/applications/${app.id}`}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">{app.projectName}</h3>
                    <p className="text-sm text-muted-foreground">{app.id} • {app.sector} • {app.category}</p>
                    <p className="text-sm text-muted-foreground mt-1">{app.location} • {app.investment}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <StatusBadge status={app.status} />
                    <p className="text-xs text-muted-foreground">{app.updatedAt}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {apps.length === 0 && (
          <Card><CardContent className="p-12 text-center text-muted-foreground">No applications found.</CardContent></Card>
        )}
      </div>
    </div>
  );
}
