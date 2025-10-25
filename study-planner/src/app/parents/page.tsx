"use client";

import { format, isBefore } from "date-fns";
import { ArrowUpRight, CalendarCheck2, CircleCheckBig, Mail, NotepadText } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ParentsPage() {
  const { state } = usePlanner();

  const completed = state.tasks.filter((task) => task.status === "completed").length;
  const totalTasks = state.tasks.length || 1;
  const progressPercent = Math.round((completed / totalTasks) * 100);

  const upcomingTasks = state.tasks
    .filter((task) => task.status !== "completed")
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const weeklyMood = state.dailyMetrics
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const focusTrend = weeklyMood.length
    ? weeklyMood.reduce((acc, metric) => acc + metric.focusLevel, 0) /
      weeklyMood.length
    : 0;

  return (
    <div className="space-y-8">
      <Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-background">
        <CardContent className="grid gap-6 p-6 md:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            <Badge variant="outline" className="w-fit gap-2">
              <CircleCheckBig className="h-4 w-4 text-primary" />
              Parent dashboard
            </Badge>
            <h1 className="text-3xl font-semibold md:text-4xl">
              Real-time learning pulse for guardians
            </h1>
            <p className="text-muted-foreground">
              Keep up with progress, energy, and upcoming milestones—without micromanaging. StudyCompass surfaces highlights and flags so you can support with confidence.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="default" className="gap-2">
                <Mail className="h-4 w-4" />
                Weekly email digest
              </Button>
              <Button variant="outline" className="gap-2">
                <ArrowUpRight className="h-4 w-4" />
                Download summary
              </Button>
            </div>
          </div>
          <div className="rounded-xl border bg-background/70 p-4 shadow-sm">
            <h3 className="text-sm font-semibold">Progress snapshot</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Completion across {state.tasks.length} planned items
            </p>
            <Progress value={progressPercent} className="mt-4" />
            <p className="mt-2 text-2xl font-semibold text-primary">{progressPercent}%</p>
            <p className="text-xs text-muted-foreground">
              {completed} completed · {state.tasks.length - completed} in motion
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarCheck2 className="h-5 w-5 text-primary" />
              Upcoming priorities
            </CardTitle>
            <CardDescription>
              Next assignments, projects, and checkpoints that need attention.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                All clear! Completed work will appear here once new items are added.
              </p>
            ) : (
              upcomingTasks.map((task) => {
                const overdue = isBefore(new Date(task.dueDate), new Date());
                return (
                  <div
                    key={task.id}
                    className="flex flex-col gap-2 rounded-lg border bg-card/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.subject}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={overdue ? "destructive" : "secondary"} className="capitalize">
                        Due {format(new Date(task.dueDate), "MMM d")}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {task.priority} priority
                      </Badge>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <NotepadText className="h-5 w-5 text-primary" />
              Wellbeing pulse
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyMood.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Daily reflections will appear once the learner completes a check-in.
              </p>
            ) : (
              <ScrollArea className="h-64 pr-2">
                <ul className="space-y-3 text-sm">
                  {weeklyMood.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-lg border bg-secondary/20 p-3"
                    >
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{format(new Date(entry.date), "EEE, MMM d")}</span>
                        <span className="capitalize">{entry.mood}</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-foreground">
                        Focus {entry.focusLevel}/10 · Energy {entry.energyLevel}/10
                      </p>
                      {entry.reflection ? (
                        <p className="mt-1 text-xs text-muted-foreground">
                          “{entry.reflection}”
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            )}
            <div className="mt-4 rounded-lg border bg-card/40 p-3 text-xs text-muted-foreground">
              Average focus this week:{" "}
              <span className="font-semibold text-foreground">
                {focusTrend.toFixed(1)}/10
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
