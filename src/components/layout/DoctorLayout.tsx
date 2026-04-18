import { Outlet, NavLink } from "react-router-dom";
import { LayoutDashboard, Calendar, FileText, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/doctor", icon: LayoutDashboard, label: "Patients" },
  { to: "/doctor/appointments", icon: Calendar, label: "Appointments" },
  { to: "/doctor/prescriptions", icon: FileText, label: "Rx" },
  { to: "/doctor/chat", icon: MessageCircle, label: "Chat" },
  { to: "/doctor/profile", icon: User, label: "Profile" },
];

export function DoctorLayout() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card safe-bottom">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/doctor"}
              className={({ isActive }) =>
                cn("flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs transition-colors", isActive ? "text-primary" : "text-muted-foreground")
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
