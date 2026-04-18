import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const patients = [
  { id: "c1", name: "Alex Johnson", lastMsg: "Thank you, doctor!", time: "10:30 AM", unread: 1 },
  { id: "c2", name: "Maria Garcia", lastMsg: "When should I take the medicine?", time: "Yesterday", unread: 3 },
];

const msgs = [
  { id: "1", text: "Hello doctor, I have a question about my medication.", time: "10:00 AM", isPatient: true },
  { id: "2", text: "Of course, what would you like to know?", time: "10:05 AM", isPatient: false },
  { id: "3", text: "Should I take it before or after meals?", time: "10:10 AM", isPatient: true },
  { id: "4", text: "Take it 30 minutes after meals for best results.", time: "10:15 AM", isPatient: false },
];

export default function DoctorChat() {
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(msgs);

  const send = () => {
    if (!message.trim()) return;
    setMessages([...messages, { id: `${Date.now()}`, text: message, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isPatient: false }]);
    setMessage("");
  };

  if (selected) {
    const p = patients.find((x) => x.id === selected);
    return (
      <div className="flex h-screen flex-col pb-20">
        <div className="flex items-center gap-3 border-b bg-card px-4 py-3">
          <Button variant="ghost" size="icon" onClick={() => setSelected(null)}><ArrowLeft className="h-5 w-5" /></Button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">{p?.name.charAt(0)}</div>
          <p className="font-medium text-sm">{p?.name}</p>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.isPatient ? "justify-start" : "justify-end")}>
              <div className={cn("max-w-[75%] rounded-2xl px-4 py-2", m.isPatient ? "rounded-tl-sm bg-secondary" : "rounded-tr-sm bg-primary text-primary-foreground")}>
                <p className="text-sm">{m.text}</p>
                <p className={cn("mt-1 text-[10px]", m.isPatient ? "text-muted-foreground" : "text-primary-foreground/70")}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t bg-card px-4 py-3">
          <div className="flex gap-2">
            <Input placeholder="Type a message..." value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} className="flex-1" />
            <Button size="icon" onClick={send}><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Patient Chat</h1>
      <div className="mt-4 space-y-2">
        {patients.map((p) => (
          <Card key={p.id} className="cursor-pointer hover:shadow-md" onClick={() => setSelected(p.id)}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">{p.name.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between"><p className="font-medium text-sm">{p.name}</p><span className="text-xs text-muted-foreground">{p.time}</span></div>
                <p className="truncate text-xs text-muted-foreground">{p.lastMsg}</p>
              </div>
              {p.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">{p.unread}</span>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
