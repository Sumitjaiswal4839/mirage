"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle, ArrowUpRight, AlertCircle, RefreshCw, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
              <Github className="w-6 h-6" />
              GitHub Upload Guide (Step-by-Step)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              As an AI, main directly GitHub par upload nahi kar sakta, lekin aap ye steps follow karke turant kar sakte hain:
            </p>
            
            <div className="space-y-4">
              <div className="bg-black/40 p-4 rounded border border-primary/10">
                <h4 className="text-primary font-bold mb-2">1. Download ZIP</h4>
                <p className="text-sm text-muted-foreground">Top bar se project ka ZIP download karein aur use apne computer par Extract karein.</p>
              </div>

              <div className="bg-black/40 p-4 rounded border border-primary/10">
                <h4 className="text-primary font-bold mb-2">2. Create GitHub Repo</h4>
                <p className="text-sm text-muted-foreground">GitHub.com par jayein, naya repository banayein (e.g., "mirage-threat-intel").</p>
              </div>

              <div className="bg-black/40 p-4 rounded border border-primary/10">
                <h4 className="text-primary font-bold mb-2">3. Terminal Commands</h4>
                <div className="bg-muted p-3 rounded font-code text-xs text-primary/80 space-y-1">
                  <p>git init</p>
                  <p>git add .</p>
                  <p>git commit -m "Initial commit of Mirage System"</p>
                  <p>git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git</p>
                  <p>git push -u origin main</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-primary/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-primary font-headline">
              <Download className="w-6 h-6" />
              Download Icon Troubleshooting
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/30 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Icon Still Missing?</AlertTitle>
              <AlertDescription>
                Agar aapko Top Bar mein <strong>Publish</strong> ke bagal mein icon nahi dikh raha:
              </AlertDescription>
            </Alert>

            <div className="grid gap-4">
              <div className="bg-black/40 p-5 rounded border border-primary/20 font-code text-sm space-y-4">
                <div className="flex items-start gap-3">
                  <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">OPT-A</span>
                  <div>
                    <p className="text-primary font-bold">Full Screen Mode:</p>
                    <p className="text-muted-foreground">Press <strong>F11</strong> to toggle full screen. Small screens hide the icon.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">OPT-B</span>
                  <div>
                    <p className="text-primary font-bold">Browser Zoom:</p>
                    <p className="text-muted-foreground">Try <strong>Ctrl + Minus (-)</strong> to zoom out. This often reveals hidden buttons.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="text-center pt-12 border-t border-primary/10 mt-10">
        <p className="text-[10px] font-code text-primary/30 uppercase tracking-[0.5em]">
          Terminal Connection Secured // GitHub Protocol Loaded
        </p>
      </footer>
    </div>
  );
}
