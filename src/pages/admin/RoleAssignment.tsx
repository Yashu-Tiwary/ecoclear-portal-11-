import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const users = [
  { id: "3", name: "Dr. Priya Sharma", currentRole: "scrutiny" },
  { id: "4", name: "Amit Verma", currentRole: "mom" },
  { id: "6", name: "Vikram Singh", currentRole: "scrutiny" },
];

export default function RoleAssignment() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Role Assignment</h1>
      <p className="text-muted-foreground">Assign or change roles for government officers</p>

      <div className="grid gap-4">
        {users.map((u) => (
          <Card key={u.id}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{u.name}</p>
                <p className="text-sm text-muted-foreground">Current: <Badge variant="secondary" className="capitalize ml-1">{u.currentRole}</Badge></p>
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue={u.currentRole}>
                  <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="scrutiny">Scrutiny Team</SelectItem>
                    <SelectItem value="mom">MoM Team</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={() => toast({ title: "Role updated", description: `${u.name}'s role has been updated.` })}>
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
