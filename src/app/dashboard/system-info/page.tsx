"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle, ArrowUpRight, AlertCircle, RefreshCw } from "lucide-react";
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
              <Download className="w-6 h-6" />
              ZIP Download Guide (Kahan hai Download Icon?)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/30 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Icon Missing?</AlertTitle>
              <AlertDescription>
                Agar aapko Top Bar mein <strong>Publish</strong> button ke bagal mein download icon nahi dikh raha, toh niche diye gaye steps try karein.
              </AlertDescription>
            </Alert>

            <div className="grid gap-4">
              <div className="bg-black/40 p-5 rounded border border-primary/20 font-code text-sm space-y-4">
                <div className="flex items-start gap-3">
                  <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">OPT-A</span>
                  <div>
                    <p className="text-primary font-bold">Screen Resize:</p>
                    <p className="text-muted-foreground">Browser window ko Full Screen karein (F11 press karein). Kabhi kabhi choti screen par icon chup jata hai.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">OPT-B</span>
                  <div>
                    <p className="text-primary font-bold">Check Left Side:</p>
                    <p className="text-muted-foreground">Screen ke upar Left corner mein jahan "Mirage CyberView" likha hai, uske bagal mein dekhiye.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">OPT-C</span>
                  <div>
                    <p className="text-primary font-bold">Project List:</p>
                    <p className="text-muted-foreground">Piche dashboard par ja kar project card par jo "Three Dots" (...) hote hain, wahan check karein.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg flex items-center gap-4">
                <RefreshCw className="w-8 h-8 text-primary animate-spin-slow" />
                <p className="text-xs text-muted-foreground italic">
                  Note: Download icon ek "Tray" jaisa dikhta hai jisme niche ki taraf arrow hota hai. Yeh button sirf tabhi dikhta hai jab project open ho.
                </p>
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
                Aap data manifest ko dashboard se export kar sakte hain. Yeh code nahi, balki system ki current status report (JSON) download karega.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <ShieldCheck className="w-5 h-5 text-primary" />
                System Protocol
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Security protocols are active. All downloads are scanned for malware before encryption.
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
