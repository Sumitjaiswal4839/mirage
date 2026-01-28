import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp } from "lucide-react";

const attackData = [
  { type: 'brute force', attacks: 1, total: 3, color: 'from-blue-500 to-cyan-400' },
  { type: 'phishing', attacks: 1, total: 3, color: 'from-purple-500 to-pink-500' },
  { type: 'sql injection', attacks: 1, total: 3, color: 'from-teal-500 to-green-400' },
];

export function AttackTypeDistribution() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">Attack Type Distribution</CardTitle>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        {attackData.map((attack) => {
          const percentage = (attack.attacks / attack.total) * 100;
          return (
            <div key={attack.type} className="grid grid-cols-12 items-center gap-4 text-sm">
              <div className="col-span-2 font-medium capitalize">{attack.type}</div>
              <div className="col-span-1 text-muted-foreground">{attack.attacks} attacks</div>
              <div className="col-span-8">
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div 
                    className={`bg-gradient-to-r ${attack.color} h-2.5 rounded-full`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="col-span-1 text-right font-medium">{percentage.toFixed(1)}%</div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
