import { useState } from "react";
import { Search, Check, X, Ban, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { adminUsers } from "@/data/mock-data";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const statusColors = {
  active: "bg-health-green/10 text-health-green",
  pending: "bg-health-warning/10 text-health-warning",
  blocked: "bg-health-danger/10 text-health-danger",
};

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const { toast } = useToast();

  const filtered = adminUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">User Management</h1>

      <div className="relative mt-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search users..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="mt-3 flex gap-2">
        {["all", "patient", "doctor"].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium capitalize", roleFilter === r ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {filtered.map((u) => (
          <Card key={u.id}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">{u.name.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{u.name}</p>
                <p className="text-xs text-muted-foreground">{u.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-[10px] capitalize">{u.role}</Badge>
                  <Badge className={cn("text-[10px]", statusColors[u.status])}>{u.status}</Badge>
                </div>
              </div>
              <div className="flex gap-1">
                {u.status === "pending" && (
                  <Button size="icon" variant="ghost" className="h-7 w-7 text-health-green" onClick={() => toast({ title: "Approved", description: `${u.name} has been approved` })}>
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                )}
                <Button size="icon" variant="ghost" className="h-7 w-7 text-health-warning" onClick={() => toast({ title: "Blocked", description: `${u.name} has been blocked` })}>
                  <Ban className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => toast({ title: "Deleted", description: `${u.name} has been removed` })}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
