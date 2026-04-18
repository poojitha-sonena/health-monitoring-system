import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/onboarding"), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-primary">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          <div className="absolute inset-0 animate-pulse-ring rounded-full bg-primary-foreground/20" />
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-foreground/20">
            <Activity className="h-12 w-12 text-primary-foreground" />
          </div>
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-primary-foreground">HealthTrack Pro</h1>
          <p className="mt-1 text-primary-foreground/70 text-sm">Your health, our priority</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
