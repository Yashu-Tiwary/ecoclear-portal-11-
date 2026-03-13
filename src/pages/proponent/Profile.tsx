import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground">Profile</h1>
      <Card>
        <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input defaultValue={user?.name} />
          </div>
          <div>
            <Label>Username</Label>
            <Input defaultValue={user?.username} disabled />
          </div>
          <div>
            <Label>Email</Label>
            <Input defaultValue={user?.email} />
          </div>
          <div>
            <Label>Role</Label>
            <Input defaultValue={user?.role} disabled className="capitalize" />
          </div>
          <Button onClick={() => toast({ title: "Profile updated" })}>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
