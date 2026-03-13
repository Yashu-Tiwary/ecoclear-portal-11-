import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

const logs = [
  { id: "1", timestamp: "2024-12-18 14:32:00", user: "admin", action: "Created user 'vikram'", ip: "192.168.1.100" },
  { id: "2", timestamp: "2024-12-18 13:15:00", user: "scrutiny", action: "Referred application EC-2024-003", ip: "192.168.1.105" },
  { id: "3", timestamp: "2024-12-17 16:45:00", user: "mom", action: "Finalized MoM for EC-2024-005", ip: "192.168.1.110" },
  { id: "4", timestamp: "2024-12-17 10:20:00", user: "proponent", action: "Submitted application EC-2024-001", ip: "203.45.67.89" },
  { id: "5", timestamp: "2024-12-16 09:00:00", user: "admin", action: "Updated sector 'Mining' configuration", ip: "192.168.1.100" },
  { id: "6", timestamp: "2024-12-15 18:30:00", user: "scrutiny", action: "Raised Essential Docs for EC-2024-004", ip: "192.168.1.105" },
  { id: "7", timestamp: "2024-12-15 11:00:00", user: "admin", action: "Uploaded new Meeting Gist template", ip: "192.168.1.100" },
  { id: "8", timestamp: "2024-12-14 15:45:00", user: "proponent", action: "Uploaded 3 documents for EC-2024-001", ip: "203.45.67.89" },
];

export default function AuditLogs() {
  const [search, setSearch] = useState("");
  const filtered = logs.filter((l) =>
    l.action.toLowerCase().includes(search.toLowerCase()) || l.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Audit Logs</h1>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search logs..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Timestamp</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Action</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b hover:bg-muted/30">
                  <td className="p-4 text-sm text-muted-foreground font-mono">{log.timestamp}</td>
                  <td className="p-4 text-sm font-medium text-foreground capitalize">{log.user}</td>
                  <td className="p-4 text-sm text-foreground">{log.action}</td>
                  <td className="p-4 text-sm text-muted-foreground font-mono">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
