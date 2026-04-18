import { Users, Stethoscope, Calendar, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminStats } from "@/data/mock-data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { label: "Total Users", value: adminStats.totalUsers, icon: Users, color: "text-primary bg-primary/10" },
  { label: "Active Doctors", value: adminStats.activeDoctors, icon: Stethoscope, color: "text-health-green bg-health-green/10" },
  { label: "Appointments Today", value: adminStats.appointmentsToday, icon: Calendar, color: "text-health-info bg-health-info/10" },
  { label: "Active Alerts", value: adminStats.activeAlerts, icon: AlertTriangle, color: "text-health-danger bg-health-danger/10" },
];

export default function AdminDashboard() {
  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="py-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <p className="mt-2 text-2xl font-bold">{s.value.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader className="pb-2"><CardTitle className="text-base">User Growth</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={adminStats.userGrowth}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="users" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
