"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SystemInfoPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Info className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">
            System Information & Protocols
          </h1>
        </div>
        <p className="text-muted-foreground font-code text-sm">
          Terminal Status: <span className="text-primary">OPERATIONAL</span> | Evaluation Cycle: 2.4.0-MIRAGE
        </p>
      </header>

      <div className="grid gap-6">
        <Card className="bg-card/50 border-primary/40 shadow-[0_0_20px_rgba(0,255,255,0.1)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-primary">
              <Download className="w-6 h-6" />
              Project Source Retrieval Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-foreground/80 leading-relaxed">
              To download the complete source code of this terminal as a project ZIP, look beyond the application window itself:
            </p>
            
            <div className="grid gap-4">
                <div className="bg-black/40 p-5 rounded border border-primary/20 font-code text-sm space-y-4">
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">01</span>
                    <p className="text-primary">Look at the **very top right corner** of your browser window (the Firebase Studio interface).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">02</span>
                    <p className="text-primary">Locate the icon representing a **Downward Arrow over a Tray** (next to the project name).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">03</span>
                    <p className="text-primary">Click it to trigger the compression engine and receive your `.zip` archive.</p>
                </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-lg border border-border/50 italic text-xs text-muted-foreground">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    Note: The download button is part of the IDE frame, not the application's navigation menu.
                </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                <HardDrive className="w-5 h-5 text-primary" />
                Intelligence Export
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                Individual data manifests can be exported from the <span className="text-primary">Dashboard</span> using the <span className="text-primary">Export Manifest</span> button. This generates a JSON snapshot of current threats.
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
                Evaluation mode is currently <span className="text-primary">ACTIVE</span>. Security filters have been lowered for demonstration purposes. Use any identity vector to bypass the login gate.
                </p>
            </CardContent>
            </Card>
        </div>
      </div>

      <footer className="text-center pt-12 border-t border-primary/10 mt-10">
        <p className="text-[10px] font-code text-primary/30 uppercase tracking-[0.5em]">
          Terminal Connection Secured // End of Documentation
        </p>
      </footer>
    </div>
  );
}
