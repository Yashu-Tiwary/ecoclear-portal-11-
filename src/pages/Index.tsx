import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

export default function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-foreground">EC Portal</h1>
        <p className="text-xl text-muted-foreground mb-6">Environmental Clearance Management Portal</p>
        <Link to="/"><Button>Go to Home</Button></Link>
      </div>
    </div>
  );
}
