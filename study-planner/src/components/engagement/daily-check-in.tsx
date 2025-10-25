"use client";

import { useState } from "react";
import { format } from "date-fns";
import { SmilePlus } from "lucide-react";
import { v4 as uuid } from "uuid";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const moods = [
  { value: "energized", label: "Energized" },
  { value: "balanced", label: "Balanced" },
  { value: "tired", label: "Tired" },
  { value: "overwhelmed", label: "Overwhelmed" },
] as const;

type MoodValue = (typeof moods)[number]["value"];

export function DailyCheckIn() {
  const { state, addDailyMetric } = usePlanner();
  const today = new Date().toISOString().slice(0, 10);
  const existing = state.dailyMetrics.find((metric) => metric.date === today);
  const [focusLevel, setFocusLevel] = useState(existing?.focusLevel ?? 6);
  const [energyLevel, setEnergyLevel] = useState(existing?.energyLevel ?? 6);
  const [mood, setMood] = useState<MoodValue>(existing?.mood ?? "balanced");
  const [reflection, setReflection] = useState(existing?.reflection ?? "");

  const submit = () => {
    addDailyMetric({
      id: existing?.id ?? uuid(),
      date: today,
      focusLevel,
      energyLevel,
      mood,
      reflection,
    });
  };

  return (
    <Card className="h-full">
      <CardHeader className="space-y-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          <SmilePlus className="h-5 w-5 text-primary" />
          Daily Check-in
        </CardTitle>
        <CardDescription>
          Track wellbeing to unlock precise motivation boosts and keep parents aligned.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="focusRange" className="flex items-center justify-between">
              <span>Focus level</span>
              <Badge variant="outline">{focusLevel}/10</Badge>
            </Label>
            <Input
              id="focusRange"
              type="range"
              min={1}
              max={10}
              value={focusLevel}
              onChange={(event) => setFocusLevel(Number(event.target.value))}
            />
          </div>
          <div>
            <Label htmlFor="energyRange" className="flex items-center justify-between">
              <span>Energy level</span>
              <Badge variant="outline">{energyLevel}/10</Badge>
            </Label>
            <Input
              id="energyRange"
              type="range"
              min={1}
              max={10}
              value={energyLevel}
              onChange={(event) => setEnergyLevel(Number(event.target.value))}
            />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <Label htmlFor="moodSelect">Mood</Label>
            <div className="grid grid-cols-2 gap-2">
              {moods.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => setMood(entry.value)}
                  className={`rounded-lg border p-2 text-sm transition hover:border-primary hover:bg-primary/10 ${
                    mood === entry.value ? "border-primary bg-primary/10" : ""
                  }`}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label htmlFor="reflection">Reflection</Label>
            <Textarea
              id="reflection"
              placeholder="What felt strong today? Where do you need support?"
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
            />
          </div>
        </div>

        <Button onClick={submit} className="w-full">
          Save check-in
        </Button>

        {state.dailyMetrics.length > 0 ? (
          <div className="rounded-xl border bg-secondary/20 p-3 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">Latest entries</p>
            <ul className="mt-2 space-y-1">
              {state.dailyMetrics
                .slice()
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 3)
                .map((metric) => (
                  <li key={metric.id} className="flex items-center justify-between">
                    <span>{format(new Date(metric.date), "MMM d")}</span>
                    <span>
                      Focus {metric.focusLevel}/10 · Energy {metric.energyLevel}/10
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
