import { useState } from "react";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { prescriptions } from "@/data/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function DoctorPrescriptions() {
  const { toast } = useToast();

  return (
    <div className="px-4 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Prescriptions</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="mr-1 h-4 w-4" /> New</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Write Prescription</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Patient Name</Label><Input placeholder="Select patient" /></div>
              <div><Label>Medication</Label><Input placeholder="e.g. Aspirin 100mg" /></div>
              <div><Label>Dosage</Label><Input placeholder="e.g. 1 tablet daily" /></div>
              <div><Label>Duration</Label><Input placeholder="e.g. 30 days" /></div>
              <div><Label>Notes</Label><Textarea placeholder="Additional instructions..." /></div>
              <Button className="w-full" onClick={() => toast({ title: "Prescription Sent", description: "Patient has been notified" })}>Send Prescription</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-4 space-y-2">
        {prescriptions.map((p) => (
          <Card key={p.id}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-health-green/10">
                <FileText className="h-5 w-5 text-health-green" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{p.patientName}</p>
                <p className="text-xs text-muted-foreground">{p.medication} • {p.dosage}</p>
                <p className="text-xs text-muted-foreground">{p.duration} • {p.date}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
