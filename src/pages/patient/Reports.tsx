import { FileText, Upload, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { reports } from "@/data/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function PatientReports() {
  const { toast } = useToast();

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Reports</h1>

      {/* Upload */}
      <div className="mt-4 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-8 text-center">
        <Upload className="mx-auto h-10 w-10 text-primary/50" />
        <p className="mt-2 text-sm font-medium">Upload Medical Report</p>
        <p className="text-xs text-muted-foreground">PDF or Image, max 10MB</p>
        <Button variant="outline" className="mt-3" onClick={() => toast({ title: "Upload", description: "File upload will work with backend integration" })}>
          Choose File
        </Button>
      </div>

      {/* Past Reports */}
      <h2 className="mt-6 text-sm font-semibold text-muted-foreground">PAST REPORTS</h2>
      <div className="mt-2 space-y-2">
        {reports.map((r) => (
          <Card key={r.id}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.date} • {r.type} • {r.size}</p>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-4 w-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
