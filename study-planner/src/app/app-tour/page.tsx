import { Brain, CalendarHeart, CalendarRange, Clock, Compass, Rocket } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const milestones = [
  {
    icon: CalendarRange,
    title: "Dynamic schedule",
    description:
      "Auto-distributes assignments across the week, factoring in due dates, energy trends, and focus capacity.",
  },
  {
    icon: Clock,
    title: "Timers and rituals",
    description:
      "Library of focus sprints, recharge breaks, and guided warmups to help students start quickly and finish strong.",
  },
  {
    icon: Brain,
    title: "Motivation therapist",
    description:
      "Context-aware encouragement delivered via chat so learners bounce back when the day feels heavy.",
  },
  {
    icon: CalendarHeart,
    title: "Parent-ready reports",
    description:
      "Weekly digests and on-demand dashboards with wellbeing insights, task status, and highlights worth celebrating.",
  },
];

const tourSteps = [
  {
    label: "01",
    title: "Create today's plan",
    details:
      "Add tasks or sync them from your classroom portal. StudyCompass proposes a schedule that adapts to your preferred session length.",
  },
  {
    label: "02",
    title: "Launch a focus sprint",
    details:
      "Start a timer linked to a task. Sessions are logged automatically and appear in parent dashboards instantly.",
  },
  {
    label: "03",
    title: "Log a wellbeing check-in",
    details:
      "Capture focus and energy in under 30 seconds. The AI therapist customizes prompts and celebrates steady wins.",
  },
  {
    label: "04",
    title: "Share progress with family",
    details:
      "Send a polished update with one click. Parents see the upcoming milestones that need their support most.",
  },
];

export default function AppTourPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <Badge variant="outline" className="w-fit gap-2">
          <Compass className="h-4 w-4 text-primary" />
          Welcome tour
        </Badge>
        <h1 className="text-3xl font-semibold md:text-4xl">
          Discover how StudyCompass guides every learning journey.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          From setting the agenda to logging reflections, the experience is optimized for momentum. Students stay in the zone, and parents get transparent updates in real time.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {milestones.map((milestone) => {
          const Icon = milestone.icon;
          return (
            <Card key={milestone.title} className="h-full">
              <CardHeader className="space-y-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <CardTitle className="text-xl">{milestone.title}</CardTitle>
                <CardDescription>{milestone.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </section>

      <Separator />

      <section className="space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Guided walkthrough</h2>
            <p className="text-muted-foreground">
              A clear rhythm for using the platform every study day — simple, repeatable, powerful.
            </p>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Rocket className="h-4 w-4" />
            4-step launchpad
          </Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {tourSteps.map((step) => (
            <Card key={step.label} className="h-full border-dashed">
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <span className="text-sm font-semibold text-primary">{step.label}</span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
