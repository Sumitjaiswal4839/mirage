"use client";

import { Info, Download, Terminal, HardDrive, ShieldCheck, HelpCircle, ArrowUpRight } from "lucide-react";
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
              ZIP Download Guide (Kahan hai Download?)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg flex items-start gap-3">
              <ArrowUpRight className="w-6 h-6 text-primary shrink-0 animate-bounce" />
              <div>
                <p className="text-sm font-bold text-primary uppercase">Upar dekhiye (Look at the Top Bar):</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Aapke browser window mein sabse upar ek black bar hai jahan "Firebase Studio" likha hai.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
                <div className="bg-black/40 p-5 rounded border border-primary/20 font-code text-sm space-y-4">
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">ST-01</span>
                    <p className="text-primary">Screen ke **Top-Right corner** mein jaayein (Publish button ke left side).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">ST-02</span>
                    <p className="text-primary">Wahan ek **Download icon** hai (Arrow pointing down into a tray).</p>
                </div>
                <div className="flex items-start gap-3">
                    <span className="bg-primary text-black px-2 py-0.5 rounded text-xs font-bold">ST-03</span>
                    <p className="text-primary">Uspe click karte hi aapka pura project `.zip` file mein download ho jayega.</p>
                </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-lg border border-border/50 italic text-xs text-muted-foreground">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    Note: Agar aapko icon nahi dikh raha, toh ensure karein ki aap "Mirage CyberView" project ke andar hain.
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
                Aap data manifest ko dashboard se bhi export kar sakte hain JSON format mein.
                </p>
            </CardContent>
            </Card>

            <Card className="bg-card/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                <Terminal className="w-5 h-5 text-primary" />
                Terminal Security
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                System encryption is active. All forensic logs are being recorded for audit.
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
