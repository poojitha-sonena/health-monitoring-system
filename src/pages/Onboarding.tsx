import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: Activity,
    title: "Track Your Health",
    description: "Monitor heart rate, blood pressure, SpO2, and temperature in real-time with beautiful charts.",
  },
  {
    icon: Users,
    title: "Connect with Doctors",
    description: "Book appointments, chat with specialists, and receive digital prescriptions instantly.",
  },
  {
    icon: ShieldCheck,
    title: "Stay Safe",
    description: "Get instant alerts for abnormal readings and access your emergency SOS button anytime.",
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const goToLogin = () => navigate("/login");
  const next = () => (step < 2 ? setStep(step + 1) : goToLogin());

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-background px-6 py-12">
      <Button variant="ghost" className="self-end text-muted-foreground" onClick={goToLogin}>
        Skip
      </Button>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.3 }}
          className="flex flex-1 flex-col items-center justify-center text-center"
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary/10">
            {(() => {
              const Icon = steps[step].icon;
              return <Icon className="h-14 w-14 text-primary" />;
            })()}
          </div>
          <h2 className="mt-8 text-2xl font-bold">{steps[step].title}</h2>
          <p className="mt-3 max-w-xs text-muted-foreground">{steps[step].description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${i === step ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"}`}
            />
          ))}
        </div>
        <Button className="w-full max-w-xs" size="lg" onClick={next}>
          {step < 2 ? "Next" : "Get Started"}
        </Button>
      </div>
    </div>
  );
}
