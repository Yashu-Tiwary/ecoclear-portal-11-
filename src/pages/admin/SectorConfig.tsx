import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { SECTORS } from "@/lib/mock-data";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function SectorConfig() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Sector Configuration</h1>
        <Button onClick={() => toast({ title: "Add sector dialog" })}>
          <Plus className="w-4 h-4 mr-2" /> Add Sector
        </Button>
      </div>

      <div className="grid gap-3">
        {SECTORS.map((sector) => (
          <Card key={sector}>
            <CardContent className="p-4 flex items-center justify-between">
              <span className="font-medium text-foreground">{sector}</span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
