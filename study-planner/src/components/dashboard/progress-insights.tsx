"use client";

import { useMemo } from "react";
import { format } from "date-fns";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { BrainCircuit, TrendingUp } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

ChartJS.register(ArcElement, Tooltip, Legend);

export function ProgressInsights() {
  const { state } = usePlanner();

  const focusTrend = useMemo(() => {
    const sorted = state.dailyMetrics.slice().sort((a, b) => a.date.localeCompare(b.date));
    return sorted.map((metric) => ({
      date: format(new Date(metric.date), "MMM d"),
      focus: metric.focusLevel,
      energy: metric.energyLevel,
    }));
  }, [state.dailyMetrics]);

  const subjectHours = useMemo(() => {
    const map = new Map<string, number>();

    state.sessions.forEach((session) => {
      const task = session.taskId
        ? state.tasks.find((item) => item.id === session.taskId)
        : undefined;
      const subject = task?.subject ?? "Independent";
      map.set(subject, (map.get(subject) ?? 0) + session.durationMinutes / 60);
    });

    state.tasks.forEach((task) => {
      if (task.status === "completed" && !map.has(task.subject)) {
        map.set(task.subject, 1);
      }
    });

    const datasets = Array.from(map.entries()).map(([subject, hours]) => ({
      subject,
      hours: Number(hours.toFixed(1)),
    }));

    return datasets.length
      ? datasets
      : [
          { subject: "Math", hours: 2 },
          { subject: "Science", hours: 1.5 },
          { subject: "Languages", hours: 1 },
        ];
  }, [state.sessions, state.tasks]);

  const completionRate = useMemo(() => {
    const completed = state.tasks.filter((task) => task.status === "completed").length;
    const total = state.tasks.length || 1;
    return Math.round((completed / total) * 100);
  }, [state.tasks]);

  const doughnutData = useMemo(() => {
    const pending = state.tasks.filter((task) => task.status === "pending").length;
    const inProgress = state.tasks.filter((task) => task.status === "in-progress").length;
    const completed = state.tasks.filter((task) => task.status === "completed").length || 1;

    return {
      labels: ["Pending", "In Progress", "Completed"],
      datasets: [
        {
          data: [pending, inProgress, completed],
          backgroundColor: ["#f97316", "#2563eb", "#22c55e"],
          borderWidth: 0,
        },
      ],
    };
  }, [state.tasks]);

  return (
    <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
      <Card>
        <CardHeader className="flex flex-col gap-2">
          <CardTitle className="flex items-center gap-2 text-xl">
            <TrendingUp className="h-5 w-5 text-primary" />
            Learning Trajectory
          </CardTitle>
          <CardDescription>
            Monitor focus and energy patterns to help parents spot trends quickly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={focusTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" tickLine={false} stroke="#9CA3AF" />
                <YAxis domain={[0, 10]} tickCount={6} axisLine={false} tickLine={false} />
                <RechartsTooltip />
                <Line type="monotone" dataKey="focus" stroke="#2563eb" strokeWidth={2} dot />
                <Line type="monotone" dataKey="energy" stroke="#f97316" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold">Weekly Progress</h4>
              <p className="text-xs text-muted-foreground">
                Completion rate across all planned tasks.
              </p>
              <Progress value={completionRate} className="mt-3" />
              <p className="mt-2 text-sm font-semibold">{completionRate}% completed</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold">Hours per subject</h4>
              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectHours}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <RechartsTooltip />
                    <Bar dataKey="hours" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <BrainCircuit className="h-5 w-5 text-primary" />
            Momentum Snapshot
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="mx-auto h-48 w-48">
            <Doughnut
              data={doughnutData}
              options={{
                cutout: "70%",
                plugins: {
                  legend: {
                    display: false,
                  },
                },
              }}
            />
          </div>
          <div className="space-y-2 text-sm">
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f97316]" />
                Pending
              </span>
              <Badge variant="outline">
                {
                  state.tasks.filter((task) => task.status === "pending")
                    .length
                }
              </Badge>
            </p>
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                In progress
              </span>
              <Badge variant="outline">
                {
                  state.tasks.filter((task) => task.status === "in-progress")
                    .length
                }
              </Badge>
            </p>
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                Completed
              </span>
              <Badge variant="outline">
                {
                  state.tasks.filter((task) => task.status === "completed")
                    .length
                }
              </Badge>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
