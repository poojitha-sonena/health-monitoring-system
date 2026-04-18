import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, Bell, HelpCircle, Info, LogOut, Pill, ChevronRight, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { currentPatient, medicineReminders } from "@/data/mock-data";
import { useTheme } from "@/hooks/useTheme";

export default function PatientProfile() {
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  const menuItems = [
    { icon: Settings, label: "Settings", action: () => {} },
    { icon: HelpCircle, label: "Help & Support", action: () => {} },
    { icon: Info, label: "About App", action: () => {} },
  ];

  return (
    <div className="px-4 py-6">
      {/* Profile Header */}
      <div className="flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
          {currentPatient.name.charAt(0)}
        </div>
        <h1 className="mt-3 text-xl font-bold">{currentPatient.name}</h1>
        <p className="text-sm text-muted-foreground">{currentPatient.email}</p>
        <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
          <span>Age: {currentPatient.age}</span>
          <span>Blood: {currentPatient.bloodGroup}</span>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <Card className="mt-6">
        <CardContent className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            <span className="text-sm font-medium">Dark Mode</span>
          </div>
          <Switch checked={isDark} onCheckedChange={toggle} />
        </CardContent>
      </Card>

      {/* Medicine Reminders */}
      <Card className="mt-4">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Pill className="h-4 w-4" /> Medicine Reminders
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {medicineReminders.map((med) => (
            <div key={med.id} className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
              <div>
                <p className="text-sm font-medium">{med.name}</p>
                <p className="text-xs text-muted-foreground">{med.dosage} • {med.frequency}</p>
              </div>
              <span className="text-xs font-medium text-primary">{med.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Menu */}
      <div className="mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-secondary"
          >
            <item.icon className="h-5 w-5 text-muted-foreground" />
            <span className="flex-1 text-left">{item.label}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
        <button
          onClick={() => navigate("/login")}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="h-5 w-5" />
          <span className="flex-1 text-left">Logout</span>
        </button>
      </div>
    </div>
  );
}
