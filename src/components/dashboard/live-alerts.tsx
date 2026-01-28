"use client";

import { useState, useEffect } from "react";
import type { Alert } from "@/lib/data";
import { initialAlerts, generateRandomAlert } from "@/lib/data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { AtSign, Dot } from "lucide-react";

export function LiveAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);

  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts((prevAlerts) => {
        const newAlert = generateRandomAlert();
        const updatedAlerts = [newAlert, ...prevAlerts];
        return updatedAlerts.slice(0, 20); // Keep last 20 alerts
      });
    }, 3000); // Add a new alert every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollArea className="h-96">
      <div className="space-y-4 pr-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex justify-between items-start animate-in fade-in-20">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Dot className="text-accent animate-pulse h-6 w-6" />
                <p className="font-code text-sm text-foreground">{alert.ip}</p>
              </div>
              <div className="flex items-center gap-2 pl-8 text-xs text-muted-foreground">
                <AtSign className="h-3 w-3" />
                <span>Target: {alert.target}</span>
              </div>
              <p className="pl-8 text-xs text-muted-foreground">Attempts: {alert.attempts}</p>
            </div>
            <Badge variant="outline" className="text-accent border-accent/50 text-xs">{alert.source}</Badge>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
