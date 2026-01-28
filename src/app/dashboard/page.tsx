import { ThreatMonitoring } from "@/components/dashboard/threat-monitoring";
import { VulnerabilityOverview } from "@/components/dashboard/vulnerability-overview";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, ShieldQuestion } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, here's your cyber threat overview.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Real-time Threat Monitoring</CardTitle>
            <CardDescription>Live feed of simulated security events.</CardDescription>
          </CardHeader>
          <CardContent>
            <ThreatMonitoring />
          </CardContent>
        </Card>
        <VulnerabilityOverview />
        <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">All Systems Operational</div>
            <p className="text-xs text-muted-foreground">Last check: a few seconds ago</p>
          </CardContent>
        </Card>
        <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Incidents</CardTitle>
            <ShieldQuestion className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">No active security incidents</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
