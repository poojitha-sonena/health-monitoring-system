import { useState } from "react";
import { Check, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const requests = [
  { id: "r1", patient: "Alex Johnson", date: "Feb 15, 2026", time: "10:00 AM", reason: "Routine checkup" },
  { id: "r2", patient: "Maria Garcia", date: "Feb 16, 2026", time: "2:30 PM", reason: "Follow-up on BP" },
  { id: "r3", patient: "John Doe", date: "Feb 18, 2026", time: "11:00 AM", reason: "Chest pain consultation" },
];

export default function DoctorAppointments() {
  const [reqs, setReqs] = useState(requests);
  const { toast } = useToast();

  const handleAction = (id: string, action: "accept" | "reject") => {
    setReqs(reqs.filter((r) => r.id !== id));
    toast({ title: action === "accept" ? "Accepted" : "Rejected", description: `Appointment ${action}ed` });
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Appointment Requests</h1>

      <div className="mt-4 space-y-2">
        {reqs.map((r) => (
          <Card key={r.id}>
            <CardContent className="py-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{r.patient}</p>
                  <p className="text-xs text-muted-foreground">{r.reason}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {r.date} at {r.time}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-health-green hover:bg-health-green/10" onClick={() => handleAction(r.id, "accept")}>
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleAction(r.id, "reject")}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {reqs.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No pending requests</p>}
      </div>
    </div>
  );
}
