"use client";

import { useRouter } from "next/navigation";
import { BrainCircuit, Terminal, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login logic - any credentials work in this prototype
    router.push("/dashboard");
  };

  return (
    <Card className="w-full max-w-md bg-black/80 backdrop-blur-xl border-primary/20 shadow-[0_0_50px_-12px_rgba(0,255,255,0.3)]">
      <CardHeader className="text-center space-y-1">
        <div className="flex justify-center mb-6 relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
          <BrainCircuit className="w-16 h-16 text-primary animate-pulse z-10" />
        </div>
        <CardTitle className="text-3xl font-headline uppercase tracking-[0.2em] text-primary">
          Mirage Control
        </CardTitle>
        <CardDescription className="text-muted-foreground/60 font-code text-xs uppercase tracking-widest">
          Secure Terminal Access Point
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Identity Vector</Label>
              <div className="relative">
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="admin@mirage.io" 
                  required 
                  className="bg-primary/5 border-primary/20 focus:border-primary/50 font-code placeholder:text-primary/20"
                />
                <Terminal className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Access Cipher</Label>
              <div className="relative">
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="bg-primary/5 border-primary/20 focus:border-primary/50 font-code"
                />
                <Shield className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30" />
              </div>
            </div>
          </div>
          
          <Button type="submit" className="w-full bg-primary/10 border border-primary/50 text-primary hover:bg-primary hover:text-black font-headline uppercase tracking-widest transition-all duration-300">
            Initialize Authentication
          </Button>

          <div className="pt-4 border-t border-primary/10 text-center space-y-2">
            <p className="text-[10px] font-code text-primary/40 uppercase tracking-[0.3em] animate-pulse">
              System Status: Simulation Mode
            </p>
            <p className="text-[9px] font-code text-muted-foreground/40 uppercase">
              Notice: Any credentials accepted for terminal evaluation
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
