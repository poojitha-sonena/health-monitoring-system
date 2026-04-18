import { useNavigate } from "react-router-dom";
import { Moon, Sun, HelpCircle, Info, LogOut, ChevronRight, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/hooks/useTheme";

export default function DoctorProfile() {
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="px-4 py-6">
      <div className="flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">S</div>
        <h1 className="mt-3 text-xl font-bold">Dr. Sarah Chen</h1>
        <p className="text-sm text-muted-foreground">Cardiologist</p>
        <p className="text-xs text-muted-foreground">45 patients • 4.9 ⭐</p>
      </div>

      <Card className="mt-6">
        <CardContent className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            <span className="text-sm font-medium">Dark Mode</span>
          </div>
          <Switch checked={isDark} onCheckedChange={toggle} />
        </CardContent>
      </Card>

      <div className="mt-4 space-y-1">
        {[{ icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Help" }, { icon: Info, label: "About" }].map((item) => (
          <button key={item.label} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-secondary">
            <item.icon className="h-5 w-5 text-muted-foreground" /><span className="flex-1 text-left">{item.label}</span><ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
        <button onClick={() => navigate("/login")} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-destructive hover:bg-destructive/10">
          <LogOut className="h-5 w-5" /><span className="flex-1 text-left">Logout</span>
        </button>
      </div>
    </div>
  );
}
