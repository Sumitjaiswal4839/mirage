"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Eye,
  MapPin,
  Server,
  Clock,
  AlertTriangle,
  Shield,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { initialThreatData, type Threat } from "@/lib/data";
import { cn } from "@/lib/utils";

const severityConfig = {
  CRITICAL: {
    icon: AlertTriangle,
    color: "bg-red-500/20 text-red-400 border-red-500/30",
    label: "Critical",
  },
  HIGH: {
    icon: ShieldAlert,
    color: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    label: "High",
  },
  MEDIUM: {
    icon: ShieldCheck,
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    label: "Medium",
  },
  LOW: {
    icon: Shield,
    color: "bg-green-500/20 text-green-400 border-green-500/30",
    label: "Low",
  },
};

const statusConfig = {
  ACTIVE: { color: "bg-red-500/20 text-red-400 border-red-500/30" },
  INVESTIGATING: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  CONTAINED: { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  RESOLVED: { color: "bg-green-500/20 text-green-400 border-green-500/30" },
};

function ThreatCard({ threat }: { threat: Threat }) {
  const SeverityIcon = severityConfig[threat.severity].icon;

  return (
    <div className="bg-card/60 backdrop-blur-sm border border-border/30 rounded-lg p-6 space-y-4 transition-all hover:border-primary/50 hover:bg-card">
      <div className="space-y-2">
        <h3 className="font-bold text-lg truncate">{threat.title}</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn("font-semibold", severityConfig[threat.severity].color)}
          >
            <SeverityIcon className="h-3.5 w-3.5 mr-1.5" />
            {threat.severity}
          </Badge>
          <Badge
            variant="outline"
            className={cn("font-semibold uppercase", statusConfig[threat.status].color)}
          >
            {threat.status}
          </Badge>
          <Badge variant="secondary" className="font-code text-xs">
            {threat.type}
          </Badge>
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 h-10">
        {threat.description}
      </p>
      <div className="space-y-2 text-sm text-muted-foreground border-t border-border/20 pt-4">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary/70" />
          <span className="font-code">{threat.ip}</span>
        </div>
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-primary/70" />
          <span>{threat.target}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary/70" />
          <span>
            Detected {threat.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} {threat.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit'})}
          </span>
        </div>
      </div>
      <Button variant="outline" className="w-full">
        <Eye className="mr-2" />
        View Details
      </Button>
    </div>
  );
}

export default function ThreatManagementPage() {
  const [threats, setThreats] = useState<Threat[]>([]);

  useEffect(() => {
    const sortedThreats = [...initialThreatData].sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
    setThreats(sortedThreats);
  }, []);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
            <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
            </Link>
            <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">
                    Threat Management
                </h1>
            </div>
        </div>
        <Button>
          <Plus className="mr-2" />
          Report Threat
        </Button>
      </header>

      <div className="bg-card/50 border border-border/20 rounded-lg p-4 flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search threats..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="investigating">Investigating</SelectItem>
            <SelectItem value="contained">Contained</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="All Severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-4">
          Showing {threats.length} threats
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {threats.map((threat) => (
            <ThreatCard key={threat.id} threat={threat} />
          ))}
        </div>
      </div>
    </div>
  );
}
