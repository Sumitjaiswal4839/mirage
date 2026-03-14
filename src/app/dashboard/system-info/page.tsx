"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle, ArrowUpRight, AlertCircle, RefreshCw, Github, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function SystemInfoPage() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: "Command Copied",
      description: "Commands copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const gitCommands = `git init
git add .
git commit -m "Initial commit: Mirage System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <Info className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-wider uppercase text-primary">
            Terminal Deployment Protocols
          </h1>
        </div>
        <p className="text-muted-foreground font-code text-sm">
          System Status: <span className="text-primary">READY FOR EXFILTRATION</span> | Version: 2.4.0-MIRAGE
        </p>
      </header>

      <div className="grid gap-6">
        {/* Step 1: Download */}
        <Card className="bg-card/40 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-headline text-primary">
              <Download className="w-6 h-6" />
              PHASE 1: Project Extraction (ZIP)
            </CardTitle>
            <CardDescription>Pehle aapko code apne computer par lena hoga.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-black/40 p-4 rounded border border-primary/10 space-y-3">
              <p className="text-sm text-foreground">
                1. Screen ke <strong>Top-Right</strong> kone mein dekhiye (Publish button ke theek left mein).
              </p>
              <p className="text-sm text-foreground">
                2. Wahan ek <strong>Tray with Down Arrow</strong> (<Download className="inline w-4 h-4" />) icon hoga. Use click karein.
              </p>
              <p className="text-sm text-muted-foreground italic">
                *Agar icon nahi dikh raha, toh browser zoom ko 90% karein (Ctrl + Minus).
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Step 2: GitHub Guide */}
        <Card className="bg-card/40 border-primary/30 shadow-[0_0_30px_rgba(0,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-headline text-primary">
              <Github className="w-6 h-6" />
              PHASE 2: GitHub Server Upload
            </CardTitle>
            <CardDescription>ZIP extract karne ke baad, ye steps follow karein:</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-black font-bold rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">1</div>
                <div>
                  <h4 className="font-bold text-foreground">Create Repository</h4>
                  <p className="text-sm text-muted-foreground">GitHub par naya repository banayein aur uska URL copy kar lein.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary text-black font-bold rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1">2</div>
                <div className="flex-1 space-y-3">
                  <h4 className="font-bold text-foreground">Run Terminal Commands</h4>
                  <p className="text-sm text-muted-foreground">Apne extracted folder mein Terminal/CMD kholein aur ye commands chalayein:</p>
                  
                  <div className="relative group">
                    <pre className="bg-black/60 p-4 rounded border border-primary/20 font-code text-xs text-primary/90 overflow-x-auto">
                      {gitCommands}
                    </pre>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyToClipboard(gitCommands)}
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <Alert className="bg-primary/5 border-primary/20">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle className="text-xs uppercase">Important</AlertTitle>
                    <AlertDescription className="text-xs">
                      `YOUR_USERNAME` aur `YOUR_REPO_NAME` ko apne GitHub details se badlein.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Troubleshooting */}
        <Card className="bg-card/40 border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-headline text-destructive">
              <AlertCircle className="w-5 h-5" />
              Troubleshooting: Button Still Missing?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
              <li>Aapne shayad project ko "Preview" mode mein khola hai. Editor mein wapas jayein.</li>
              <li>Browser window ko full screen (F11) karein.</li>
              <li>Chrome browser ka latest version use karein.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <footer className="text-center pt-12 border-t border-primary/10">
        <p className="text-[10px] font-code text-primary/30 uppercase tracking-[0.5em]">
          Deployment Protocol v4.1 // End of Line
        </p>
      </footer>
    </div>
  );
}
