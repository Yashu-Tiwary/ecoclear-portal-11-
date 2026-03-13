import { useParams, Link } from "react-router-dom";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { WorkflowTracker } from "@/components/WorkflowTracker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, FileText, Download, CheckCircle, AlertTriangle, RotateCcw, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ScrutinyReview() {
  const { id } = useParams();
  const app = MOCK_APPLICATIONS.find((a) => a.id === id);
  const [deficiency, setDeficiency] = useState("");

  if (!app) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Application not found.</p>
        <Link to="/scrutiny/queue"><Button variant="link">Back to queue</Button></Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/scrutiny/queue" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Back to Queue
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{app.projectName}</h1>
          <p className="text-muted-foreground">{app.id} • {app.proponentName}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      <Card>
        <CardHeader><CardTitle>Workflow Progress</CardTitle></CardHeader>
        <CardContent><WorkflowTracker currentStatus={app.status} /></CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Project Information</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[
              ["Sector", app.sector], ["Category", app.category], ["Location", app.location],
              ["Investment", app.investment], ["Payment", app.paymentStatus],
              ["Transaction ID", app.paymentTransactionId || "N/A"],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between py-1 border-b last:border-0">
                <span className="text-muted-foreground">{l}</span>
                <span className="font-medium text-foreground">{v}</span>
              </div>
            ))}
            <p className="text-muted-foreground pt-2">{app.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Documents ({app.documents.length})</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {app.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.size}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => toast({ title: "Document verified", description: doc.name })}>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </Button>
                    <Button variant="ghost" size="icon"><Download className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Deficiency / Essential Document Request</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={deficiency}
            onChange={(e) => setDeficiency(e.target.value)}
            placeholder="Describe the deficiency or missing document..."
            rows={3}
          />
          <div className="flex gap-3 flex-wrap">
            <Button variant="destructive" onClick={() => toast({ title: "Essential Documents Sought", description: "Proponent has been notified." })}>
              <AlertTriangle className="w-4 h-4 mr-2" /> Raise Essential Docs Sought
            </Button>
            <Button variant="outline" onClick={() => toast({ title: "Application Returned", description: "Sent back to proponent for corrections." })}>
              <RotateCcw className="w-4 h-4 mr-2" /> Return for Correction
            </Button>
            <Button onClick={() => toast({ title: "Application Referred", description: "Referred for expert meeting. Meeting gist will be generated." })}>
              <Send className="w-4 h-4 mr-2" /> Approve & Refer for Meeting
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
