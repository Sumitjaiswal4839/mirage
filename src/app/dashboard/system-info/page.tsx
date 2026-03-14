"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SystemInfoPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Info className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">
            System Information
          </h1>
        </div>
        <p className="text-muted-foreground font-code text-sm">
          Terminal Status: <span className="text-primary">OPERATIONAL</span> | Version: 2.4.0-MIRAGE
        </p>
      </header>

      <div className="grid gap-6">
        <Card className="bg-card/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Download className="w-5 h-5 text-primary" />
              Project Source Download
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              To download the complete source code of this Mirage terminal as a ZIP file:
            </p>
            <div className="bg-black/40 p-4 rounded border border-primary/10 font-code text-xs space-y-2">
              <p className="text-primary flex items-center gap-2">
                <Terminal className="w-3 h-3" /> Step 1: Look at the top-right header of your browser window.
              </p>
              <p className="text-primary flex items-center gap-2">
                <Terminal className="w-3 h-3" /> Step 2: Locate the <span className="bg-primary/20 px-1 rounded">Download</span> icon (down arrow over a tray).
              </p>
              <p className="text-primary flex items-center gap-2">
                <Terminal className="w-3 h-3" /> Step 3: Click to initialize the project compression and download.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <HardDrive className="w-5 h-5 text-primary" />
              Intelligence Data Export
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Individual data reports can be exported from the main Dashboard or the Threat Management page using the <span className="text-primary">Export Manifest</span> or <span className="text-primary">Export Report</span> buttons.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ShieldCheck className="w-5 h-5 text-primary" />
              Access Protocols
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              This terminal is currently in <span className="text-primary">Simulation Mode</span>. Authentication is bypassable using any standard identity vector during current evaluation cycles.
            </p>
          </CardContent>
        </Card>
      </div>

      <footer className="text-center pt-8">
        <p className="text-[10px] font-code text-primary/30 uppercase tracking-[0.4em]">
          End of System Documentation
        </p>
      </footer>
    </div>
  );
}
