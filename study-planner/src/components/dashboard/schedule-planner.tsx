"use client";

import { addDays, format } from "date-fns";
import { useMemo } from "react";
import { AlarmClock, CalendarClock, Target } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PlannerTask } from "@/lib/types";

const studyTimes = ["06:00", "08:00", "10:00", "13:00", "15:00", "19:00", "21:00"];

function buildDailyPlan(tasks: PlannerTask[]) {
  const days = Array.from({ length: 5 }).map((_, index) => {
    const date = addDays(new Date(), index);
    return {
      label: format(date, "EEE"),
      date,
      tasks: [] as PlannerTask[],
    };
  });

  const backlog = [...tasks]
    .filter((task) => task.status !== "completed")
    .sort(
      (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
    );

  backlog.forEach((task, idx) => {
    const column = idx % days.length;
    days[column].tasks.push(task);
  });

  return days;
}

export function SchedulePlanner() {
  const { state, setWeeklyGoalHours, setPreferredStudyDuration } = usePlanner();

  const dailyPlan = useMemo(() => buildDailyPlan(state.tasks), [state.tasks]);

  return (
    <Card className="h-full">
      <CardHeader className="space-y-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          <CalendarClock className="h-5 w-5 text-primary" />
          Schedule Blueprint
        </CardTitle>
        <CardDescription>
          Stay on pace with automatic allocation of assignments across your week.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 rounded-lg border p-4 lg:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="goalHours" className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" /> Weekly study goal (hours)
            </Label>
            <Input
              id="goalHours"
              type="number"
              min={5}
              max={60}
              value={state.weeklyGoalHours}
              onChange={(event) => setWeeklyGoalHours(Number(event.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredDuration" className="flex items-center gap-2">
              <AlarmClock className="h-4 w-4 text-primary" /> Preferred session length (minutes)
            </Label>
            <Input
              id="preferredDuration"
              type="number"
              min={20}
              max={120}
              step={5}
              value={state.preferredStudyDuration}
              onChange={(event) =>
                setPreferredStudyDuration(Number(event.target.value))
              }
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {dailyPlan.map((day) => (
            <div key={day.label} className="rounded-xl border p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{day.label}</h4>
                <span className="text-xs text-muted-foreground">
                  {format(day.date, "MMM d")}
                </span>
              </div>
              <div className="mt-3 space-y-3">
                {day.tasks.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Open block — add focus time or light review.
                  </p>
                ) : (
                  day.tasks.map((task, index) => (
                    <div
                      key={task.id}
                      className="rounded-lg border bg-secondary/20 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{task.title}</span>
                        <Badge variant="outline" className="capitalize">
                          {task.type}
                        </Badge>
                      </div>
                      <p className="mt-1 text-muted-foreground">
                        {studyTimes[index % studyTimes.length]} · {task.subject}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full">
          Download printable agenda
        </Button>
      </CardContent>
    </Card>
  );
}
