"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Heart, MessageCircle, Sparkle, Wand2 } from "lucide-react";
import { v4 as uuid } from "uuid";

import { usePlanner } from "@/components/providers/planner-provider";
import { getTherapistResponse } from "@/lib/ai-therapist";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatMessage {
  id: string;
  author: "student" | "therapist";
  content: string;
  createdAt: string;
  microAction?: string;
}

const starterPrompts = [
  "I'm feeling tired but still have work to do.",
  "Today was stressful and I lost focus.",
  "I nailed my math quiz! What's next?",
  "How can I reset after a tough study session?",
];

export default function TherapistPage() {
  const { state } = usePlanner();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: uuid(),
      author: "therapist",
      content:
        "Hey there! I\'m your motivation partner. Tell me how you\'re feeling, and I\'ll help you reset, recharge, or plan your next win.",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;
    const studentMessage: ChatMessage = {
      id: uuid(),
      author: "student",
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, studentMessage]);
    setInput("");
    setIsProcessing(true);

    const response = getTherapistResponse(content, state);
    const therapistMessage: ChatMessage = {
      id: uuid(),
      author: "therapist",
      content: response.reply,
      microAction: response.microAction,
      createdAt: new Date().toISOString(),
    };
    setTimeout(() => {
      setMessages((prev) => [...prev, therapistMessage]);
      setIsProcessing(false);
    }, 500);
  };

  return (
    <div className="space-y-8">
      <Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-background">
        <CardContent className="grid gap-6 p-6 md:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            <Badge variant="outline" className="w-fit gap-2">
              <Heart className="h-4 w-4 text-primary" />
              AI Therapist
            </Badge>
            <h1 className="text-3xl font-semibold md:text-4xl">
              Motivation that listens, responds, and keeps you moving.
            </h1>
            <p className="text-muted-foreground">
              Drop a note about how you&apos;re feeling and receive empathetic coaching plus a micro-action to build momentum. Every response leverages your recent progress so guidance stays relevant.
            </p>
            <div className="flex flex-wrap gap-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border px-3 py-1 text-xs transition hover:border-primary hover:bg-primary/10"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border bg-background/70 p-4 text-sm shadow-sm">
            <p className="font-semibold">How it works</p>
            <ul className="mt-2 space-y-2 text-muted-foreground">
              <li>• Analyze mood, focus, and workload patterns.</li>
              <li>• Suggest a bite-sized action you can take now.</li>
              <li>• Offer reframing to highlight progress.</li>
              <li>• Summaries sync into the parent dashboard.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="h-[620px]">
        <CardHeader className="space-y-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MessageCircle className="h-5 w-5 text-primary" />
            Chat log
          </CardTitle>
          <CardDescription>
            Conversations stay private to you, but highlights feed insights for your guardians.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4">
          <ScrollArea className="flex-1 rounded-xl border bg-secondary/10 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.author === "student" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-md rounded-2xl border p-3 text-sm shadow-sm ${
                      message.author === "student"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="mt-2 text-[11px] opacity-70">
                      {format(new Date(message.createdAt), "MMM d, HH:mm")}
                    </p>
                    {message.author === "therapist" && message.microAction ? (
                      <div className="mt-3 rounded-lg bg-primary/5 p-2 text-xs text-primary">
                        <p className="flex items-center gap-2 font-semibold">
                          <Sparkle className="h-4 w-4" />
                          Micro-action
                        </p>
                        <p className="text-primary/80">{message.microAction}</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="flex flex-col gap-3 md:flex-row">
            <Input
              placeholder="Share what&apos;s on your mind…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage(input);
                }
              }}
            />
            <Button onClick={() => sendMessage(input)} disabled={isProcessing}>
              <Wand2 className="mr-2 h-4 w-4" />
              {isProcessing ? "Thinking..." : "Send encouragement"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
