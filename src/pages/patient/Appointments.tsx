import { useState } from "react";
import { Calendar, Clock, Star, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { doctors, specializations, appointments } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function PatientAppointments() {
  const [filter, setFilter] = useState("All");
  const { toast } = useToast();

  const filteredDoctors = filter === "All" ? doctors : doctors.filter((d) => d.specialty === filter);

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Appointments</h1>

      {/* Upcoming */}
      <h2 className="mt-4 text-sm font-semibold text-muted-foreground">UPCOMING</h2>
      <div className="mt-2 space-y-2">
        {appointments.filter((a) => a.status === "upcoming").map((a) => (
          <Card key={a.id}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
                {a.date.split("-")[2]}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{a.doctorName}</p>
                <p className="text-xs text-muted-foreground">{a.specialty} • {a.time}</p>
              </div>
              <Badge variant="secondary" className="text-xs">{a.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Find Doctor */}
      <h2 className="mt-6 text-sm font-semibold text-muted-foreground">FIND A DOCTOR</h2>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
        {specializations.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              filter === s ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {filteredDoctors.map((doc) => (
          <Card key={doc.id}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                {doc.name.split(" ").pop()?.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{doc.name}</p>
                <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                <div className="flex items-center gap-1 text-xs text-health-warning">
                  <Star className="h-3 w-3 fill-current" /> {doc.rating}
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" disabled={!doc.available}>{doc.available ? "Book" : "Unavailable"}</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Book with {doc.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">{doc.specialty} • ⭐ {doc.rating}</p>
                    <div className="grid grid-cols-3 gap-2">
                      {["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM", "4:00 PM", "5:30 PM"].map((t) => (
                        <Button key={t} variant="outline" size="sm" className="text-xs" onClick={() => toast({ title: "Booked!", description: `Appointment with ${doc.name} at ${t}` })}>
                          {t}
                        </Button>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
