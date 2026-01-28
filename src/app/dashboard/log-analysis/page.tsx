"use client";

import { useState } from "react";
import { analyzeLogs, type AnalyzeLogsOutput } from "@/ai/flows/analyze-logs-for-suspicious-activity";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const threatLevelConfig = {
    LOW: {
        icon: ShieldCheck,
        color: "bg-green-500/20 text-green-400 border-green-500/30",
        label: "Low"
    },
    MEDIUM: {
        icon: ShieldAlert,
        color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        label: "Medium"
    },
    HIGH: {
        icon: AlertTriangle,
        color: "bg-red-500/20 text-red-400 border-red-500/30",
        label: "High"
    }
}

export default function LogAnalysisPage() {
    const [logs, setLogs] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<AnalyzeLogsOutput | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async () => {
        if (!logs) {
            setError("Log content cannot be empty.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const analysisResult = await analyzeLogs({ logs });
            setResult(analysisResult);
        } catch (e) {
            setError("Failed to analyze logs. Please try again.");
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold font-headline">Log Analysis</h1>
                <p className="text-muted-foreground">
                    Utilize GenAI to monitor logs for suspicious patterns or known attack signatures.
                </p>
            </header>
            <Card>
                <CardHeader>
                    <CardTitle>Log Input</CardTitle>
                    <CardDescription>Paste your log data below for analysis.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea
                        placeholder={`2024-07-29T10:00:15Z - INFO - User 'admin' logged in from 192.168.1.1\n2024-07-29T10:01:22Z - WARN - Failed login attempt for user 'root' from 10.0.0.5\n2024-07-29T10:01:23Z - WARN - Failed login attempt for user 'root' from 10.0.0.5\n2024-07-29T10:01:24Z - WARN - Failed login attempt for user 'root' from 10.0.0.5\n2024-07-29T10:02:05Z - ERROR - SQL Injection attempt detected from 203.0.113.42: ' OR 1=1; --`}
                        value={logs}
                        onChange={(e) => setLogs(e.target.value)}
                        className="min-h-[250px] font-code text-sm"
                        disabled={isLoading}
                    />
                    <Button onClick={handleAnalyze} disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            "Analyze Logs"
                        )}
                    </Button>
                </CardContent>
            </Card>

            {error && (
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{error}</p>
                    </CardContent>
                </Card>
            )}

            {result && (
                 <Card>
                    <CardHeader>
                        <CardTitle>Analysis Result</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="font-semibold">Threat Level:</span>
                            <Badge variant="outline" className={cn("font-semibold text-base", threatLevelConfig[result.threatLevel].color)}>
                                {(() => {
                                    const Icon = threatLevelConfig[result.threatLevel].icon;
                                    return <Icon className="h-4 w-4 mr-2" />;
                                })()}
                                {threatLevelConfig[result.threatLevel].label}
                            </Badge>
                        </div>
                         <div className="space-y-2">
                            <h3 className="font-semibold">Summary</h3>
                            <p className="text-muted-foreground">{result.summary}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold">Details</h3>
                            <pre className="bg-muted p-4 rounded-md font-code text-sm overflow-x-auto whitespace-pre-wrap">
                                {result.details}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
