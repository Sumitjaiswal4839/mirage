
"use client";

import {
  BrainCircuit,
  PlayCircle,
  Target,
  Timer,
  Users,
  TrendingUp,
  Map,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlobalAttackMap } from "@/components/dashboard/global-attack-map";
import { AttackTypeDistribution } from "@/components/dashboard/attack-type-distribution";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  className?: string;
}

function StatCard({ title, value, icon: Icon, className }: StatCardProps) {
  return (
    <Card className={`bg-card/80 backdrop-blur-sm border-border/50 ${className}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <div className="text-4xl font-bold">{value}</div>
        <Icon className="h-8 w-8 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { toast } = useToast();

  const handleExportSystemManifest = () => {
    const data = {
      system: "MIRAGE-ALPHA-01",
      timestamp: new Date().toISOString(),
      status: "OPERATIONAL",
      threats_detected: 3,
      active_deceptions: 2,
      log_level: "FORENSIC",
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mirage_manifest_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Manifest Generated",
      description: "System intelligence data has been exported to a JSON file.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <BrainCircuit className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">Threat Intelligence & Deception Center</h1>
            <p className="text-muted-foreground">AI-Powered Active Defense & Forensic Analysis</p>
          </div>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportSystemManifest}>
                <Download className="mr-2 h-4 w-4" />
                Export Manifest
            </Button>
            <Button asChild>
                <Link href="#">
                    <PlayCircle className="mr-2" />
                    Launch Mirage Demo
                </Link>
            </Button>
        </div>
      </header>

      <Tabs defaultValue="forensic-analysis">
        <TabsList className="grid w-full grid-cols-2 md:w-96">
          <TabsTrigger value="forensic-analysis">
            <TrendingUp className="mr-2" /> Forensic Analysis
          </TabsTrigger>
          <TabsTrigger value="attack-map">
            <Map className="mr-2" /> Attack Map
          </TabsTrigger>
        </TabsList>
        <TabsContent value="forensic-analysis" className="mt-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Attacks" value="3" icon={Target} className="text-chart-1" />
            <StatCard title="Deceptions" value="2" icon={BrainCircuit} className="text-chart-2" />
            <StatCard title="Avg Time Trapped" value="19.0m" icon={Timer} className="text-chart-3" />
            <StatCard title="Unique IPs" value="3" icon={Users} className="text-chart-4" />
          </div>
          <AttackTypeDistribution />
        </TabsContent>
        <TabsContent value="attack-map" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle className="uppercase tracking-wider">Global Attack Map</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                    <GlobalAttackMap />
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
