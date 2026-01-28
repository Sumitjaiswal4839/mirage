"use client";

import { useRouter } from "next/navigation";
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login logic
    router.push("/dashboard");
  };

  return (
    <Card className="w-full max-w-md bg-card/60 backdrop-blur-lg border-border/50">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
            <BrainCircuit className="w-12 h-12 text-primary" />
        </div>
        <CardTitle className="text-2xl font-headline uppercase tracking-wider">Threat Intelligence Center</CardTitle>
        <CardDescription>AI-Powered Active Defense & Forensic Analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full">Authenticate</Button>
        </form>
      </CardContent>
    </Card>
  );
}
