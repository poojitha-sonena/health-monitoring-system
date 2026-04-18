import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { chatConversations, chatMessages } from "@/data/mock-data";
import { cn } from "@/lib/utils";

export default function PatientChat() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, {
      id: `m${Date.now()}`,
      senderId: "p1",
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isDoctor: false,
    }]);
    setMessage("");
  };

  if (selectedChat) {
    const conv = chatConversations.find((c) => c.id === selectedChat);
    return (
      <div className="flex h-screen flex-col pb-20">
        {/* Chat Header */}
        <div className="flex items-center gap-3 border-b bg-card px-4 py-3">
          <Button variant="ghost" size="icon" onClick={() => setSelectedChat(null)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
            {conv?.doctorName.split(" ").pop()?.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-sm">{conv?.doctorName}</p>
            <p className="text-xs text-health-green">Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.isDoctor ? "justify-start" : "justify-end")}>
              <div className={cn(
                "max-w-[75%] rounded-2xl px-4 py-2",
                m.isDoctor
                  ? "rounded-tl-sm bg-secondary text-secondary-foreground"
                  : "rounded-tr-sm bg-primary text-primary-foreground"
              )}>
                <p className="text-sm">{m.text}</p>
                <p className={cn("mt-1 text-[10px]", m.isDoctor ? "text-muted-foreground" : "text-primary-foreground/70")}>
                  {m.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t bg-card px-4 py-3">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1"
            />
            <Button size="icon" onClick={sendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-bold">Chat</h1>
      <div className="mt-4 space-y-2">
        {chatConversations.map((conv) => (
          <Card key={conv.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => setSelectedChat(conv.id)}>
            <CardContent className="flex items-center gap-3 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                {conv.doctorName.split(" ").pop()?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{conv.doctorName}</p>
                  <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <Badge className="h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary p-0 text-[10px] text-primary-foreground">
                  {conv.unread}
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
