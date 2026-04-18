import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, AlertTriangle, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthMetricCard } from "@/components/patient/HealthMetricCard";
import { currentPatient, healthMetrics, weeklyHeartRate, generateRandomVitals, getHealthStatus } from "@/data/mock-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function PatientDashboard() {
  const [metrics, setMetrics] = useState(healthMetrics);
  const [showSOS, setShowSOS] = useState(false);
  const { toast } = useToast();

  const simulateIoT = () => {
    const v = generateRandomVitals();
    setMetrics({
      heartRate: { ...metrics.heartRate, value: v.heartRate, status: getHealthStatus("heartRate", v.heartRate) },
      bloodPressure: { ...metrics.bloodPressure, value: v.bloodPressure, status: "normal" },
      spo2: { ...metrics.spo2, value: v.spo2, status: getHealthStatus("spo2", v.spo2) },
      temperature: { ...metrics.temperature, value: v.temperature, status: getHealthStatus("temperature", v.temperature) },
    });
    toast({ title: "Vitals Updated", description: "Simulated IoT data received" });
  };

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Good morning 👋</p>
          <h1 className="text-xl font-bold">{currentPatient.name}</h1>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
          {currentPatient.name.charAt(0)}
        </div>
      </div>

      {/* Health Score */}
      <Card className="mt-4 border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-4 py-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-xl font-bold">{currentPatient.healthScore}</span>
          </div>
          <div>
            <p className="font-semibold">Health Score</p>
            <p className="text-sm text-muted-foreground">Your health is looking great!</p>
          </div>
          <TrendingUp className="ml-auto h-5 w-5 text-health-green" />
        </CardContent>
      </Card>

      {/* Metrics Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <HealthMetricCard title="Heart Rate" value={metrics.heartRate.value} unit={metrics.heartRate.unit} status={metrics.heartRate.status} icon="heart" />
        <HealthMetricCard title="Blood Pressure" value={metrics.bloodPressure.value} unit={metrics.bloodPressure.unit} status={metrics.bloodPressure.status} icon="bp" />
        <HealthMetricCard title="SpO2" value={metrics.spo2.value} unit={metrics.spo2.unit} status={metrics.spo2.status} icon="spo2" />
        <HealthMetricCard title="Temperature" value={metrics.temperature.value} unit={metrics.temperature.unit} status={metrics.temperature.status} icon="temp" />
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-2">
        <Button variant="outline" className="flex-1" onClick={simulateIoT}>
          <Activity className="mr-1 h-4 w-4" /> Simulate IoT
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="flex-1">
              <Plus className="mr-1 h-4 w-4" /> Add Vitals
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Enter Vitals Manually</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <div><Label>Heart Rate (bpm)</Label><Input type="number" placeholder="72" /></div>
              <div><Label>Blood Pressure</Label><Input placeholder="120/80" /></div>
              <div><Label>SpO2 (%)</Label><Input type="number" placeholder="98" /></div>
              <div><Label>Temperature (°F)</Label><Input type="number" step="0.1" placeholder="98.6" /></div>
              <Button className="w-full" onClick={() => toast({ title: "Saved", description: "Vitals recorded successfully" })}>Save</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Weekly Chart */}
      <Card className="mt-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Weekly Heart Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={weeklyHeartRate}>
              <defs>
                <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" domain={[55, 90]} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="url(#heartGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* SOS Button */}
      <motion.div className="mt-6 flex justify-center" whileTap={{ scale: 0.95 }}>
        <button
          onClick={() => {
            setShowSOS(true);
            toast({ title: "🚨 Emergency SOS Activated", description: "Emergency contacts have been notified", variant: "destructive" });
            setTimeout(() => setShowSOS(false), 3000);
          }}
          className="relative flex h-20 w-20 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-lg"
        >
          {showSOS && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-destructive/40" />}
          <div className="text-center">
            <AlertTriangle className="mx-auto h-6 w-6" />
            <span className="text-xs font-bold">SOS</span>
          </div>
        </button>
      </motion.div>
    </div>
  );
}
