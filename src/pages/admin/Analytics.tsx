import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_APPLICATIONS } from "@/lib/mock-data";

export default function Analytics() {
  const total = MOCK_APPLICATIONS.length;
  const bySector: Record<string, number> = {};
  MOCK_APPLICATIONS.forEach((a) => { bySector[a.sector] = (bySector[a.sector] || 0) + 1; });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Applications by Sector</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(bySector).map(([sector, count]) => (
                <div key={sector} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">{sector}</span>
                    <span className="text-muted-foreground">{count} ({((count / total) * 100).toFixed(0)}%)</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(count / total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Monthly Trends</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { month: "October 2024", apps: 12, cleared: 8 },
                { month: "November 2024", apps: 18, cleared: 11 },
                { month: "December 2024", apps: 15, cleared: 6 },
              ].map((m) => (
                <div key={m.month} className="flex items-center justify-between py-2 border-b last:border-0">
                  <span className="text-sm text-foreground">{m.month}</span>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{m.apps}</span> submitted,{" "}
                    <span className="font-medium text-success">{m.cleared}</span> cleared
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader><CardTitle>Processing Time Analysis</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">42</p>
                <p className="text-sm text-muted-foreground">Avg. Days to Clearance</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-success">15</p>
                <p className="text-sm text-muted-foreground">Fastest (Days)</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-warning">98</p>
                <p className="text-sm text-muted-foreground">Slowest (Days)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
