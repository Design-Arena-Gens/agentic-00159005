"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { format } from "date-fns";
import { Focus, PauseCircle, PlayCircle, RefreshCw } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PlannerTask } from "@/lib/types";

type TimerMode = "focus" | "break";

const DEFAULT_FOCUS = 25;
const DEFAULT_BREAK = 5;

export function StudyTimer() {
  const { state, addSession, updateSession } = usePlanner();
  const [focusMinutes, setFocusMinutes] = useState(DEFAULT_FOCUS);
  const [breakMinutes, setBreakMinutes] = useState(DEFAULT_BREAK);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(focusMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTask, setActiveTask] = useState<string>("none");
  const currentSessionId = useRef<string | null>(null);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(secondsLeft / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (secondsLeft % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [secondsLeft]);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.navigator.vibrate?.(200);
          setMode((previousMode) => (previousMode === "focus" ? "break" : "focus"));
          return (mode === "focus" ? breakMinutes : focusMinutes) * 60;
        }
        return prev - 1;
      });
    };

    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, mode, focusMinutes, breakMinutes]);

  useEffect(() => {
    if (!isRunning) return;
    if (!currentSessionId.current) {
      const taskId = activeTask === "none" ? undefined : activeTask;
      const payload = {
        taskId,
        startedAt: new Date().toISOString(),
        durationMinutes: focusMinutes,
      };
      addSession(payload);
      // There's no ID yet since reducer adds it, but we only need to mark completion later by matching start time.
    }
  }, [isRunning, activeTask, addSession, focusMinutes]);

  const recalibrate = (nextMode: TimerMode, nextFocus = focusMinutes, nextBreak = breakMinutes) => {
    if (isRunning) return;
    const baseline = (nextMode === "focus" ? nextFocus : nextBreak) * 60;
    setSecondsLeft(baseline);
  };

  const handlePauseToggle = () => setIsRunning((prev) => !prev);

  const handleModeChange = (nextMode: TimerMode) => {
    setMode(nextMode);
    recalibrate(nextMode);
  };

  const resetTimer = () => {
    setIsRunning(false);
    recalibrate(mode);
    if (currentSessionId.current) {
      const session = state.sessions.find((item) => item.id === currentSessionId.current);
      if (session) {
        updateSession({
          ...session,
          completedAt: new Date().toISOString(),
        });
      }
    }
    currentSessionId.current = null;
  };

  useEffect(() => {
    if (!isRunning) {
      const session = state.sessions
        .slice()
        .reverse()
        .find((item) => !item.completedAt);
      if (session) {
        currentSessionId.current = session.id;
      }
      return;
    }

    const session = state.sessions
      .slice()
      .reverse()
      .find((item) => !item.completedAt);
    if (session) {
      currentSessionId.current = session.id;
    }
  }, [isRunning, state.sessions]);

  const latestSessions = state.sessions.slice(-3).reverse();

  return (
    <Card className="h-full">
      <CardHeader className="space-y-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Focus className="h-5 w-5 text-primary" />
          Focus Timer
        </CardTitle>
        <CardDescription>
          Balance deep work and restorative breaks. Sessions are logged automatically.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={mode} onValueChange={(value) => handleModeChange(value as TimerMode)}>
          <TabsList className="w-full">
            <TabsTrigger value="focus">Focus</TabsTrigger>
            <TabsTrigger value="break">Recharge</TabsTrigger>
          </TabsList>
          <TabsContent value="focus">
            <div className="grid gap-3 md:grid-cols-[1fr,200px]">
              <div>
                <Label htmlFor="focusDuration">Focus duration (minutes)</Label>
                <Input
                  id="focusDuration"
                  type="number"
                  min={15}
                  max={120}
                  value={focusMinutes}
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    setFocusMinutes(next);
                    if (!isRunning && mode === "focus") {
                      recalibrate("focus", next, breakMinutes);
                    }
                  }}
                />
              </div>
              <div>
                <Label>Attach to task</Label>
                <Select value={activeTask} onValueChange={setActiveTask}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a task" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Unassigned focus</SelectItem>
                    {state.tasks.map((task: PlannerTask) => (
                      <SelectItem key={task.id} value={task.id}>
                        {task.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="break">
            <div>
              <Label htmlFor="breakDuration">Recharge duration (minutes)</Label>
              <Input
                id="breakDuration"
                type="number"
                min={3}
                max={45}
                value={breakMinutes}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setBreakMinutes(next);
                  if (!isRunning && mode === "break") {
                    recalibrate("break", focusMinutes, next);
                  }
                }}
              />
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex flex-col items-center gap-4 rounded-xl border bg-secondary/10 p-6 text-center">
          <span className="text-sm uppercase tracking-wider text-muted-foreground">
            {mode === "focus" ? "Deep work mode" : "Recharge mode"}
          </span>
          <div className="text-6xl font-semibold tabular-nums text-primary">
            {formattedTime}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button onClick={handlePauseToggle} size="lg">
              {isRunning ? (
                <>
                  <PauseCircle className="mr-2 h-5 w-5" /> Pause
                </>
              ) : (
                <>
                  <PlayCircle className="mr-2 h-5 w-5" /> Start
                </>
              )}
            </Button>
            <Button variant="outline" onClick={resetTimer}>
              <RefreshCw className="mr-2 h-5 w-5" /> Reset
            </Button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Recent sessions</h4>
          {latestSessions.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              Completed sessions will appear here for quick wins.
            </p>
          ) : (
            <ul className="mt-2 space-y-2 text-xs text-muted-foreground">
              {latestSessions.map((session) => (
                <li
                  key={session.id}
                  className="flex items-center justify-between rounded-lg border bg-card/40 p-2"
                >
                  <span className="font-medium text-foreground">
                    {session.taskId
                      ? state.tasks.find((task) => task.id === session.taskId)?.title ??
                        "Study session"
                      : "Independent practice"}
                  </span>
                  <span>
                    {session.durationMinutes}m ·{" "}
                    {format(new Date(session.startedAt), "MMM d, HH:mm")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
