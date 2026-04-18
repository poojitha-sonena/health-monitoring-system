import { cn } from "@/lib/utils";
import { Heart, Droplets, Wind, Thermometer, type LucideIcon } from "lucide-react";

interface HealthMetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  status: "normal" | "warning" | "danger";
  icon: "heart" | "bp" | "spo2" | "temp";
}

const iconMap: Record<string, LucideIcon> = {
  heart: Heart,
  bp: Droplets,
  spo2: Wind,
  temp: Thermometer,
};

const statusColors = {
  normal: "bg-health-green/10 text-health-green border-health-green/20",
  warning: "bg-health-warning/10 text-health-warning border-health-warning/20",
  danger: "bg-health-danger/10 text-health-danger border-health-danger/20",
};

const iconBg = {
  heart: "bg-health-danger/10 text-health-danger",
  bp: "bg-primary/10 text-primary",
  spo2: "bg-health-info/10 text-health-info",
  temp: "bg-health-warning/10 text-health-warning",
};

export function HealthMetricCard({ title, value, unit, status, icon }: HealthMetricCardProps) {
  const Icon = iconMap[icon];

  return (
    <div className={cn("rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md", statusColors[status])}>
      <div className="flex items-center justify-between">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", iconBg[icon])}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
          {status}
        </span>
      </div>
      <div className="mt-3">
        <p className="text-xs text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          {value}
          <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>
        </p>
      </div>
    </div>
  );
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
