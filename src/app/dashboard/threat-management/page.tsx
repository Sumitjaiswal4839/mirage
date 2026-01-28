"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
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
  User,
  Target,
  CheckCircle,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

function ThreatCard({ threat, onViewDetails }: { threat: Threat, onViewDetails: () => void }) {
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
      <Button variant="outline" className="w-full" onClick={onViewDetails}>
        <Eye className="mr-2" />
        View Details
      </Button>
    </div>
  );
}

function ThreatDetailsDialog({ threat, open, onOpenChange, onMarkResolved }: { threat: Threat | null, open: boolean, onOpenChange: (open: boolean) => void, onMarkResolved: (threatId: string) => void }) {
    if (!threat) return null;

    const SeverityIcon = severityConfig[threat.severity].icon;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl bg-card/95 backdrop-blur-xl border-border/50 text-foreground">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-2xl font-headline">
                        <Shield className="w-7 h-7 text-primary" />
                        {threat.title}
                    </DialogTitle>
                     <div className="flex flex-wrap items-center gap-2 pt-2">
                        <Badge variant="outline" className={cn("font-semibold", severityConfig[threat.severity].color)}>
                            <SeverityIcon className="h-3.5 w-3.5 mr-1.5" />
                            {severityConfig[threat.severity].label}
                        </Badge>
                        <Badge variant="secondary" className="font-code text-xs">{threat.type}</Badge>
                        <Badge variant="outline" className={cn("font-semibold uppercase", statusConfig[threat.status].color)}>
                            {threat.status}
                        </Badge>
                    </div>
                </DialogHeader>

                <div className="space-y-6 py-4 text-sm">
                    <div className="space-y-2">
                        <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs">Description</p>
                        <p className="text-foreground/90">{threat.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                             <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs flex items-center gap-2"><MapPin className="w-4 h-4" /> Source IP</p>
                             <p className="font-code text-base">{threat.ip}</p>
                        </div>
                         <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                             <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs flex items-center gap-2"><Target className="w-4 h-4" /> Target</p>
                             <p className="text-base">{threat.target}</p>
                        </div>
                         <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                             <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs flex items-center gap-2"><Clock className="w-4 h-4" /> Detected At</p>
                             <p className="text-base">{threat.timestamp.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'})}</p>
                        </div>
                         <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                             <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs flex items-center gap-2"><User className="w-4 h-4" /> Created By</p>
                             <p className="text-base">{threat.createdBy}</p>
                        </div>
                    </div>

                     <div className="space-y-2">
                        <p className="font-semibold text-muted-foreground tracking-wider uppercase text-xs">Affected Systems</p>
                        <div className="flex flex-wrap gap-2">
                            {threat.affectedSystems.map(system => (
                                <Badge key={system} variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 font-code font-normal">
                                    {system}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        onClick={() => onMarkResolved(threat.id)}
                        className="bg-green-600 hover:bg-green-700 text-primary-foreground w-full disabled:bg-green-600/50"
                        disabled={threat.status === 'RESOLVED'}
                    >
                        <CheckCircle className="mr-2" />
                        {threat.status === 'RESOLVED' ? 'Resolved' : 'Mark Resolved'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function ThreatManagementPage() {
  const [threats, setThreats] = useState<Threat[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [selectedThreat, setSelectedThreat] = useState<Threat | null>(null);

  const initialNewThreatState = {
    title: "",
    severity: "MEDIUM" as Threat["severity"],
    type: "",
    description: "",
    ip: "",
    target: "",
  };
  const [newThreat, setNewThreat] = useState(initialNewThreatState);

  useEffect(() => {
    const sortedThreats = [...initialThreatData].sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
    setThreats(sortedThreats);
  }, []);

  const filteredThreats = useMemo(() => {
    return threats.filter((threat) => {
      const searchMatch =
        searchQuery === "" ||
        threat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        threat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        threat.ip.toLowerCase().includes(searchQuery.toLowerCase()) ||
        threat.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        threat.target.toLowerCase().includes(searchQuery.toLowerCase());

      const statusMatch = statusFilter === "all" || threat.status.toLowerCase() === statusFilter;
      const severityMatch = severityFilter === "all" || threat.severity.toLowerCase() === severityFilter;

      return searchMatch && statusMatch && severityMatch;
    });
  }, [threats, searchQuery, statusFilter, severityFilter]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewThreat((prev) => ({ ...prev, [name]: value }));
  };

  const handleSeverityChange = (value: Threat["severity"]) => {
    setNewThreat((prev) => ({ ...prev, severity: value }));
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreat.title || !newThreat.type || !newThreat.description || !newThreat.ip || !newThreat.target) {
        alert("Please fill out all fields.");
        return;
    }
    const newThreatData: Threat = {
      id: crypto.randomUUID(),
      ...newThreat,
      status: "INVESTIGATING",
      timestamp: new Date(),
      createdBy: 'admin@mirage.com',
      affectedSystems: [],
    };
    setThreats((prev) => [newThreatData, ...prev]);
    setIsReportDialogOpen(false);
    setNewThreat(initialNewThreatState);
  };
  
  const handleMarkResolved = (threatId: string) => {
    setThreats(prev => prev.map(t => t.id === threatId ? { ...t, status: 'RESOLVED' as const } : t));
    setSelectedThreat(null);
  };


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
        <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2" />
              Report Threat
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Report New Threat</DialogTitle>
              <DialogDescription>
                Fill in the details for the new threat. Click submit when you're done.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleReportSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">Title</Label>
                  <Input id="title" name="title" value={newThreat.title} onChange={handleInputChange} className="col-span-3" required />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Textarea id="description" name="description" value={newThreat.description} onChange={handleInputChange} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">Type</Label>
                  <Input id="type" name="type" value={newThreat.type} onChange={handleInputChange} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="ip" className="text-right">Source IP</Label>
                  <Input id="ip" name="ip" value={newThreat.ip} onChange={handleInputChange} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="target" className="text-right">Target</Label>
                  <Input id="target" name="target" value={newThreat.target} onChange={handleInputChange} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="severity" className="text-right">Severity</Label>
                  <Select onValueChange={handleSeverityChange} value={newThreat.severity}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CRITICAL">Critical</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="LOW">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Submit Report</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <div className="bg-card/50 border border-border/20 rounded-lg p-4 flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search threats by title, IP, target..." className="pl-10" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <Select onValueChange={value => setStatusFilter(value)} value={statusFilter}>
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
        <Select onValueChange={value => setSeverityFilter(value)} value={severityFilter}>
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
          Showing {filteredThreats.length} of {threats.length} threats
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredThreats.map((threat) => (
            <ThreatCard key={threat.id} threat={threat} onViewDetails={() => setSelectedThreat(threat)} />
          ))}
        </div>
      </div>
      
      <ThreatDetailsDialog 
        threat={selectedThreat}
        open={!!selectedThreat}
        onOpenChange={(isOpen) => !isOpen && setSelectedThreat(null)}
        onMarkResolved={handleMarkResolved}
      />
    </div>
  );
}
