import { Activity } from "lucide-react";

import { ProgressInsights } from "@/components/dashboard/progress-insights";
import { RemindersPanel } from "@/components/dashboard/reminders-panel";
import { SchedulePlanner } from "@/components/dashboard/schedule-planner";
import { StudyTimer } from "@/components/dashboard/study-timer";
import { TaskBoard } from "@/components/dashboard/task-board";
import { DailyCheckIn } from "@/components/engagement/daily-check-in";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid gap-4 lg:grid-cols-[1.3fr,1fr]">
        <div>
          <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-transparent">
            <CardContent className="flex flex-col gap-6 p-6">
              <Badge variant="outline" className="w-fit gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Personalized Planner · AI Assisted
              </Badge>
              <div>
                <h1 className="text-3xl font-semibold md:text-4xl">
                  Stay in flow, keep parents in sync, and celebrate every win.
                </h1>
                <p className="mt-3 text-muted-foreground">
                  StudyCompass blends intelligent scheduling, wellbeing check-ins, and a motivating AI therapist so students learn confidently while their parents stay informed.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border bg-background/70 p-3 text-sm">
                  <p className="font-semibold">Smart auto-schedule</p>
                  <p className="text-muted-foreground">Dynamic agenda that adapts to due dates and focus capacity.</p>
                </div>
                <div className="rounded-lg border bg-background/70 p-3 text-sm">
                  <p className="font-semibold">Parent & student views</p>
                  <p className="text-muted-foreground">Real-time progress snapshots, reminders, and celebrations.</p>
                </div>
                <div className="rounded-lg border bg-background/70 p-3 text-sm">
                  <p className="font-semibold">Motivation coach</p>
                  <p className="text-muted-foreground">AI therapist nudges resilience when energy feels low.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <StudyTimer />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.6fr,1fr]">
        <TaskBoard />
        <RemindersPanel />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.6fr,1fr]">
        <SchedulePlanner />
        <DailyCheckIn />
      </section>

      <section>
        <ProgressInsights />
      </section>
    </div>
  );
}
