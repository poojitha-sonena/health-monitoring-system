import { AlertTriangle, AlertOctagon, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { healthAlerts } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const severityConfig = {
  critical: { icon: AlertOctagon, color: "text-health-danger bg-health-danger/10 border-health-danger/20" },
  high: { icon: AlertTriangle, color: "text-health-warning bg-health-warning/10 border-health-warning/20" },
  medium: { icon: AlertCircle, color: "text-health-info bg-health-info/10 border-health-info/20" },
};

export default function HealthAlerts() {
  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Health Alerts</h1>

      <div className="mt-4 space-y-2">
        {healthAlerts.map((a) => {
          const config = severityConfig[a.severity];
          const Icon = config.icon;
          return (
            <Card key={a.id} className={cn("border", config.color.split(" ").pop())}>
              <CardContent className="flex items-center gap-3 py-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", config.color.split(" ").slice(0, 2).join(" "))}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{a.patientName}</p>
                  <p className="text-xs text-muted-foreground">{a.metric}: <span className="font-medium text-foreground">{a.value}</span></p>
                </div>
                <div className="text-right">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", config.color.split(" ").slice(0, 2).join(" "))}>{a.severity}</span>
                  <p className="mt-1 text-[10px] text-muted-foreground">{a.time}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
