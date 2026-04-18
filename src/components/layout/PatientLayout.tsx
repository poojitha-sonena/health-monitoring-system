import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav";

export function PatientLayout() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <BottomNav />
    </div>
  );
}
