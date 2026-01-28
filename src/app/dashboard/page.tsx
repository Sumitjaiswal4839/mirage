import {
  AlertTriangle,
  Activity,
  Eye,
  Database,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlobalAttackMap } from "@/components/dashboard/global-attack-map";
import { LiveAlerts } from "@/components/dashboard/live-alerts";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  iconColor?: string;
  note?: string;
}

function StatCard({ title, value, icon: Icon, iconColor, note }: StatCardProps) {
  return (
    <Card className="bg-card/80">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-5 w-5 ${iconColor || 'text-muted-foreground'}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-4xl font-bold ${iconColor || 'text-foreground'}`}>{value}</div>
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">Mirage Control</h1>
        <p className="text-muted-foreground">Real-time Threat Intelligence Dashboard</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Intrusions" value="30" icon={AlertTriangle} iconColor="text-destructive" />
        <StatCard title="Active Threats" value="19" icon={Activity} iconColor="text-destructive" />
        <StatCard title="Mirage Sessions" value="19" icon={Eye} iconColor="text-accent" />
        <StatCard title="Forensic Records" value="24" icon={Database} iconColor="text-primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="uppercase tracking-wider">Global Attack Map</CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <GlobalAttackMap />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="uppercase tracking-wider">Live Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <LiveAlerts />
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <Link href="/dashboard/forensics">
          <Button size="lg">
            <Eye className="mr-2 h-4 w-4" />
            View Detailed Forensics
          </Button>
        </Link>
      </div>
    </div>
  );
}
