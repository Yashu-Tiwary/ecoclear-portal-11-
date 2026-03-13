import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, ArrowLeft } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">EC Portal</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login"><Button variant="outline" size="sm">Login</Button></Link>
            <Link to="/register"><Button size="sm">Register</Button></Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto max-w-3xl px-4 py-16">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <h1 className="text-4xl font-bold text-foreground mb-6">About the Portal</h1>
        <div className="prose prose-green max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg">
            The Environmental Clearance Management Portal is a unified digital platform developed under the initiative of the Government of India to streamline the process of obtaining Environmental Clearance for development projects.
          </p>
          <h2 className="text-2xl font-semibold text-foreground">Objectives</h2>
          <ul className="space-y-2 list-disc pl-6">
            <li>Digitize the end-to-end Environmental Clearance process</li>
            <li>Ensure transparency and accountability through audit trails</li>
            <li>Reduce processing time through automated workflows</li>
            <li>Provide real-time status tracking for applicants</li>
            <li>Maintain strict role-based access control</li>
          </ul>
          <h2 className="text-2xl font-semibold text-foreground">Key Stakeholders</h2>
          <ul className="space-y-2 list-disc pl-6">
            <li><strong>Project Proponents</strong> — Submit applications and track status</li>
            <li><strong>Scrutiny Team</strong> — Verify documents and validate applications</li>
            <li><strong>MoM Team</strong> — Prepare meeting gists and finalize minutes</li>
            <li><strong>Administrators</strong> — Manage users, sectors, and system configuration</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
