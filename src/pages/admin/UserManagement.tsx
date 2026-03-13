import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Search, Plus, Edit, UserX } from "lucide-react";
import { useState } from "react";

const MOCK_USERS = [
  { id: "1", name: "Admin Officer", email: "admin@ecportal.gov.in", role: "admin", status: "active" },
  { id: "2", name: "Rajesh Kumar", email: "rajesh@company.com", role: "proponent", status: "active" },
  { id: "3", name: "Dr. Priya Sharma", email: "priya@ecportal.gov.in", role: "scrutiny", status: "active" },
  { id: "4", name: "Amit Verma", email: "amit@ecportal.gov.in", role: "mom", status: "active" },
  { id: "5", name: "Sunita Devi", email: "sunita@infra.com", role: "proponent", status: "active" },
  { id: "6", name: "Vikram Singh", email: "vikram@ecportal.gov.in", role: "scrutiny", status: "inactive" },
];

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const users = MOCK_USERS.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <Button onClick={() => toast({ title: "Create user dialog would open" })}>
          <Plus className="w-4 h-4 mr-2" /> Add User
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Name</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Email</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-muted/30">
                  <td className="p-4 text-sm font-medium text-foreground">{user.name}</td>
                  <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                  <td className="p-4"><Badge variant="secondary" className="capitalize">{user.role}</Badge></td>
                  <td className="p-4">
                    <Badge variant={user.status === "active" ? "default" : "outline"} className="capitalize">
                      {user.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => toast({ title: "Edit user" })}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => toast({ title: "User deactivated" })}>
                        <UserX className="w-4 h-4" />
                      </Button>
                    </div>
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
