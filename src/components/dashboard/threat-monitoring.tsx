"use client";

import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Threat } from "@/lib/data";
import { initialThreats, generateRandomThreat } from "@/lib/data";
import { cn } from "@/lib/utils";

const severityColors: Record<Threat["severity"], string> = {
  Low: "bg-green-500/20 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  High: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Critical: "bg-red-500/20 text-red-400 border-red-500/30",
};

export function ThreatMonitoring() {
  const [threats, setThreats] = useState<Threat[]>(initialThreats);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreats((prevThreats) => {
        const newThreat = generateRandomThreat();
        const updatedThreats = [newThreat, ...prevThreats];
        return updatedThreats.slice(0, 10); // Keep last 10 threats
      });
    }, 5000); // Add a new threat every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-96 overflow-auto rounded-md border">
      <Table>
        <TableHeader className="sticky top-0 bg-card/80 backdrop-blur-sm">
          <TableRow>
            <TableHead>Threat</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Timestamp</TableHead>
            <TableHead>Source IP</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {threats.map((threat) => (
            <TableRow key={threat.id} className="animate-in fade-in-20">
              <TableCell className="font-medium">{threat.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("font-semibold", severityColors[threat.severity])}>
                  {threat.severity}
                </Badge>
              </TableCell>
              <TableCell>{threat.timestamp.toLocaleTimeString()}</TableCell>
              <TableCell className="font-code">{threat.sourceIp}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
