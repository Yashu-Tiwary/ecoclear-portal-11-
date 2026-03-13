import { useParams, Link } from "react-router-dom";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Download, Lock, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

export default function MomEditor() {
  const { id } = useParams();
  const app = MOCK_APPLICATIONS.find((a) => a.id === id);
  const [gist, setGist] = useState(app?.meetingGist || "");
  const [mom, setMom] = useState(app?.mom || "");
  const isLocked = app?.momLocked || false;

  if (!app) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Application not found.</p>
        <Link to="/mom/queue"><Button variant="link">Back to queue</Button></Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/mom/queue" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Back to Queue
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{app.projectName}</h1>
          <p className="text-muted-foreground">{app.id} • {app.sector} • {app.category}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="md:col-span-1">
          <CardHeader><CardTitle>Project Summary</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[["Proponent", app.proponentName], ["Location", app.location], ["Investment", app.investment]].map(([l, v]) => (
              <div key={l} className="flex justify-between border-b pb-1">
                <span className="text-muted-foreground">{l}</span>
                <span className="font-medium text-foreground">{v}</span>
              </div>
            ))}
            <p className="text-muted-foreground pt-2 text-xs">{app.description}</p>
            <div className="pt-3 space-y-1">
              <p className="font-medium text-foreground text-xs">Documents:</p>
              {app.documents.map((d) => (
                <div key={d.id} className="flex items-center gap-1 text-xs text-muted-foreground">
                  <FileText className="w-3 h-3" /> {d.name}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader><CardTitle>Meeting Gist</CardTitle></CardHeader>
            <CardContent>
              <Textarea
                value={gist}
                onChange={(e) => setGist(e.target.value)}
                placeholder="Enter meeting gist based on project data, documents, and sector parameters..."
                rows={6}
                disabled={isLocked}
              />
              {!isLocked && (
                <Button className="mt-3" onClick={() => toast({ title: "Gist saved" })}>
                  Save Gist
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Minutes of Meeting</CardTitle></CardHeader>
            <CardContent>
              <Textarea
                value={mom}
                onChange={(e) => setMom(e.target.value)}
                placeholder="Convert the meeting gist into formal Minutes of Meeting..."
                rows={10}
                disabled={isLocked}
              />
              {isLocked && (
                <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
                  <Lock className="w-4 h-4" /> This MoM has been finalized and locked. No further edits allowed.
                </div>
              )}
              {!isLocked && (
                <div className="flex gap-3 mt-3 flex-wrap">
                  <Button variant="outline" onClick={() => toast({ title: "MoM saved as draft" })}>
                    Save Draft
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "Exported as DOCX", description: "Download starting..." })}>
                    <Download className="w-4 h-4 mr-2" /> Export DOCX
                  </Button>
                  <Button variant="outline" onClick={() => toast({ title: "Exported as PDF", description: "Download starting..." })}>
                    <Download className="w-4 h-4 mr-2" /> Export PDF
                  </Button>
                  <Button onClick={() => toast({ title: "MoM Finalized & Locked", description: "No further edits are possible." })}>
                    <Lock className="w-4 h-4 mr-2" /> Finalize & Lock MoM
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
