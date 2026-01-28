"use client";

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { initialForensicRecords, type ForensicRecord } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const threatLevelColors = {
  HIGH: 'text-destructive',
  MEDIUM: 'text-yellow-400',
  LOW: 'text-green-400',
};

function ForensicCard({ record }: { record: ForensicRecord }) {
    return (
        <div className="bg-card border-b border-border/20 p-4 md:p-6 animate-in fade-in-20 first:rounded-t-lg last:rounded-b-lg last:border-b-0">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-4 gap-x-8 items-start">
                <div className="md:col-span-5 lg:col-span-4 space-y-4">
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Attacker IP</p>
                        <p className="font-code text-primary font-semibold">{record.ip}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Attack Methods</p>
                        <div className="flex flex-wrap gap-2">
                            {record.attackMethods.map(method => (
                                <Badge key={method} variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 font-code text-xs font-normal">
                                    {method}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-8 items-start">
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Location</p>
                        <p className="font-medium">{record.location}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Threat Level</p>
                        <p className={cn("font-bold uppercase", threatLevelColors[record.threatLevel])}>{record.threatLevel}</p>
                    </div>
                    <div className="space-y-1 sm:text-right">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Timestamp</p>
                        <p className="font-code text-sm">{record.timestamp.toLocaleString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true })}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function ForensicsPage() {
    const [records, setRecords] = useState<ForensicRecord[]>([]);

    useEffect(() => {
        const sortedRecords = [...initialForensicRecords].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
        setRecords(sortedRecords);
    }, []);

    return (
        <div className="space-y-8">
            <header className="space-y-2">
                <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Link>
                <h1 className="text-3xl font-bold font-headline tracking-wider uppercase">Forensic Analysis</h1>
                <p className="text-muted-foreground">Detailed attack intelligence and analysis</p>
            </header>
            
            <div className="border border-border/30 rounded-lg overflow-hidden">
                {records.map((record) => (
                    <ForensicCard key={record.id} record={record} />
                ))}
            </div>
        </div>
    );
}
