import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Upload, FileText, Download } from "lucide-react";

const templates = [
  { id: "1", name: "Meeting Gist Template", type: "DOCX", uploadedAt: "2024-10-15", size: "245 KB" },
  { id: "2", name: "Minutes of Meeting Template", type: "DOCX", uploadedAt: "2024-10-15", size: "312 KB" },
];

export default function TemplateManager() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Template Manager</h1>
        <Button onClick={() => toast({ title: "Upload template" })}>
          <Upload className="w-4 h-4 mr-2" /> Upload Template
        </Button>
      </div>

      <div className="grid gap-4">
        {templates.map((t) => (
          <Card key={t.id}>
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.type} • {t.size} • Uploaded {t.uploadedAt}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> Download</Button>
                <Button variant="outline" size="sm"><Upload className="w-4 h-4 mr-1" /> Replace</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
