import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SECTORS, CATEGORIES } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Check, ChevronRight, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Sector & Category", "Project Information", "Documents", "Payment", "Review & Submit"];

export default function NewApplication() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    sector: "", category: "", projectName: "", location: "", investment: "", description: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const navigate = useNavigate();

  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const handleSubmit = () => {
    toast({ title: "Application Submitted", description: "Your application has been submitted successfully." });
    navigate("/dashboard/applications");
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground">New Application</h1>

      {/* Step Indicator */}
      <div className="flex items-center gap-1">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex items-center gap-2 flex-1">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                i < step && "bg-primary text-primary-foreground",
                i === step && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                i > step && "bg-muted text-muted-foreground"
              )}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={cn("text-xs hidden lg:block", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mx-1" />}
          </div>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          {step === 0 && (
            <div className="space-y-4">
              <CardTitle className="text-lg">Select Sector & Category</CardTitle>
              <div>
                <Label>Sector</Label>
                <Select value={form.sector} onValueChange={(v) => update("sector", v)}>
                  <SelectTrigger><SelectValue placeholder="Select sector" /></SelectTrigger>
                  <SelectContent>{SECTORS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => update("category", v)}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <CardTitle className="text-lg">Project Information</CardTitle>
              <div>
                <Label>Project Name</Label>
                <Input value={form.projectName} onChange={(e) => update("projectName", e.target.value)} placeholder="Enter project name" />
              </div>
              <div>
                <Label>Location</Label>
                <Input value={form.location} onChange={(e) => update("location", e.target.value)} placeholder="State, District" />
              </div>
              <div>
                <Label>Estimated Investment</Label>
                <Input value={form.investment} onChange={(e) => update("investment", e.target.value)} placeholder="e.g. ₹500 Crore" />
              </div>
              <div>
                <Label>Project Description</Label>
                <Textarea value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Describe the project..." rows={4} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <CardTitle className="text-lg">Upload Documents</CardTitle>
              <CardDescription>Upload Environmental Impact Assessment, Site Layout, Consent Documents, etc.</CardDescription>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-2">Drag & drop files here, or click to browse</p>
                <p className="text-xs text-muted-foreground mb-4">PDF, DOCX, XLSX, PNG, JPG (Max 20MB each)</p>
                <Input type="file" multiple accept=".pdf,.docx,.xlsx,.png,.jpg" onChange={handleFileChange} className="max-w-xs mx-auto" />
              </div>
              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg text-sm">
                      <span className="text-foreground">{f.name}</span>
                      <span className="text-muted-foreground">{(f.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <CardTitle className="text-lg">Fee Payment</CardTitle>
              <CardDescription>Pay the application processing fee to proceed.</CardDescription>
              <Card className="bg-muted/50">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-foreground mb-2">₹50,000</p>
                  <p className="text-sm text-muted-foreground mb-6">Application Processing Fee</p>
                  <div className="flex gap-4 justify-center">
                    <Button variant="outline" onClick={() => toast({ title: "UPI Payment", description: "UPI payment gateway would open here." })}>
                      Pay via UPI
                    </Button>
                    <Button onClick={() => toast({ title: "Payment Successful", description: "Transaction ID: TXN-2024-99999" })}>
                      Pay via Razorpay
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <CardTitle className="text-lg">Review & Submit</CardTitle>
              <div className="space-y-3">
                {[
                  ["Sector", form.sector],
                  ["Category", form.category],
                  ["Project Name", form.projectName],
                  ["Location", form.location],
                  ["Investment", form.investment],
                  ["Documents", `${files.length} files uploaded`],
                  ["Payment", "Paid"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-2 border-b last:border-0">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className="text-sm font-medium text-foreground">{value || "Not provided"}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{form.description}</p>
            </div>
          )}

          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
              Previous
            </Button>
            {step < STEPS.length - 1 ? (
              <Button onClick={() => setStep(step + 1)}>Next</Button>
            ) : (
              <Button onClick={handleSubmit}>Submit Application</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
