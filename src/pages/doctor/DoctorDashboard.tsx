import { useState } from "react";
import { Search, AlertTriangle, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { doctorPatients, weeklyHeartRate } from "@/data/mock-data";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const statusColors = {
  stable: "bg-health-green/10 text-health-green",
  warning: "bg-health-warning/10 text-health-warning",
  critical: "bg-health-danger/10 text-health-danger",
};

export default function DoctorDashboard() {
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filtered = doctorPatients.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">My Patients</h1>
      <div className="relative mt-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search patients..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="mt-4 space-y-2">
        {filtered.map((p) => (
          <Card key={p.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => setSelectedPatient(selectedPatient === p.id ? null : p.id)}>
            <CardContent className="py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-muted-foreground">Age {p.age} • Last visit: {p.lastVisit}</p>
                </div>
                <Badge className={cn("text-xs", statusColors[p.status])}>{p.status}</Badge>
              </div>

              {selectedPatient === p.id && (
                <div className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-lg bg-secondary p-2 text-center">
                      <p className="text-xs text-muted-foreground">Heart Rate</p>
                      <p className="font-bold">{p.heartRate} bpm</p>
                    </div>
                    <div className="rounded-lg bg-secondary p-2 text-center">
                      <p className="text-xs text-muted-foreground">Blood Pressure</p>
                      <p className="font-bold">{p.bp}</p>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={120}>
                    <AreaChart data={weeklyHeartRate}>
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.1} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                  {p.status !== "stable" && (
                    <div className={cn("flex items-center gap-2 rounded-lg p-2 text-xs font-medium", statusColors[p.status])}>
                      <AlertTriangle className="h-4 w-4" />
                      {p.status === "critical" ? "Critical readings detected – immediate attention needed" : "Elevated readings – monitoring required"}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
