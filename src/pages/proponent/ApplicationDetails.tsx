import { useParams, Link } from "react-router-dom";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/StatusBadge";
import { WorkflowTracker } from "@/components/WorkflowTracker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, FileText } from "lucide-react";

export default function ApplicationDetails() {
  const { id } = useParams();
  const app = MOCK_APPLICATIONS.find((a) => a.id === id);

  if (!app) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Application not found.</p>
        <Link to="/dashboard/applications"><Button variant="link">Back to applications</Button></Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Link to="/dashboard/applications" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Back to My Applications
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{app.projectName}</h1>
          <p className="text-muted-foreground">{app.id}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      <Card>
        <CardHeader><CardTitle>Workflow Status</CardTitle></CardHeader>
        <CardContent><WorkflowTracker currentStatus={app.status} /></CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Project Details</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Sector", app.sector],
              ["Category", app.category],
              ["Location", app.location],
              ["Investment", app.investment],
              ["Submitted", app.submittedAt || "Not submitted"],
              ["Last Updated", app.updatedAt],
              ["Payment", app.paymentStatus],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between py-1 border-b last:border-0 text-sm">
                <span className="text-muted-foreground">{l}</span>
                <span className="font-medium text-foreground">{v}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
          <CardContent>
            {app.documents.length > 0 ? (
              <div className="space-y-2">
                {app.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.size} • {doc.uploadedAt}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon"><Download className="w-4 h-4" /></Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No documents uploaded.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {app.deficiencies && app.deficiencies.length > 0 && (
        <Card className="border-destructive/50">
          <CardHeader><CardTitle className="text-destructive">Deficiencies Noted</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {app.deficiencies.map((d, i) => (
                <li key={i} className="text-sm text-foreground flex items-start gap-2">
                  <span className="text-destructive font-bold">•</span> {d}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {app.momLocked && app.mom && (
        <Card className="border-success/50">
          <CardHeader><CardTitle className="text-success">Minutes of Meeting</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-foreground whitespace-pre-wrap mb-4">{app.mom}</p>
            <Button><Download className="w-4 h-4 mr-2" /> Download MoM</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
