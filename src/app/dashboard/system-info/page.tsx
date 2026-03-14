"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle, ExternalLink } from "lucide-react";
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
            <CardTitle className="flex items-center gap-2 text-xl text-primary font-headline">
              <Download className="w-6 h-6" />
              Project Source Retrieval Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <p className="text-sm font-semibold">
                IMPORTANT: You cannot download the source from the "Hello, Sumit" dashboard screen.
              </p>
            </div>

            <p className="text-sm text-foreground/80 leading-relaxed">
              Follow these exact steps to receive your project ZIP archive:
            </p>
            
            <div className="grid gap-4">
                <div className="bg-black/40 p-5 rounded border border-primary/20 font-code text-sm space-y-4">
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">01</span>
                    <p className="text-primary">Click on your project name (**Mirage CyberView**) from the main dashboard to open the code editor.</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">02</span>
                    <p className="text-primary">Look at the **black bar at the very top** of the screen (the Firebase Studio header).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">03</span>
                    <p className="text-primary">Next to the project title, find the **Download Icon** (an arrow pointing down into a tray).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">04</span>
                    <p className="text-primary">Click it to start the automated package build and download your `.zip` file.</p>
                </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-lg border border-border/50 italic text-xs text-muted-foreground">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    Note: The button is part of the browser's top interface bar, not inside the website's sidebar.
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
                Individual data manifests can be exported from the <span className="text-primary">Dashboard</span> using the <span className="text-primary">Export Manifest</span> button. This generates a JSON snapshot.
                </p>
            </CardContent>
            </Card>

            <Card className="bg-card/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                <Terminal className="w-5 h-5 text-primary" />
                Access Protocols
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                Current connection is <span className="text-primary">STABLE</span>. Use the terminal sidebar to navigate between intelligence modules.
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
