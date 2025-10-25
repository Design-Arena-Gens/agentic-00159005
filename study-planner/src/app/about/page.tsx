import { BookOpenCheck, HeartPulse, Lightbulb, LineChart, UsersRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const pillars = [
  {
    icon: LineChart,
    title: "Clarity for families",
    description:
      "Parents see progress pathways, weekly wins, and areas that need support without hovering over every assignment.",
  },
  {
    icon: Lightbulb,
    title: "Coaching mindset",
    description:
      "The platform is designed to guide, not judge. Personalised nudges encourage reflection, resilience, and healthy pacing.",
  },
  {
    icon: HeartPulse,
    title: "Wellbeing first",
    description:
      "Energy, focus, and mood check-ins ensure productivity never comes at the cost of balance.",
  },
];

const teamValues = [
  {
    title: "Evidence-backed learning design",
    details:
      "We blend cognitive science and classroom practice to craft routines that stick.",
  },
  {
    title: "Transparent collaboration",
    details:
      "Students own their plan. Parents have visibility. Educators can plug in with curated reports.",
  },
  {
    title: "Privacy & trust",
    details:
      "All data stays student-first. Sharing controls ensure families decide what gets surfaced.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <Badge variant="outline" className="w-fit gap-2">
          <UsersRound className="h-4 w-4 text-primary" />
          About StudyCompass
        </Badge>
        <h1 className="text-3xl font-semibold md:text-4xl">
          Helping learners thrive with support that feels human.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          StudyCompass is built by educators, coaches, and technologists who have sat with students during late-night cram sessions and parent-teacher conferences alike. Our mission is to give families a single place to coordinate goals, stay motivated, and celebrate growth.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Card key={pillar.title} className="h-full">
              <CardHeader className="space-y-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <CardTitle className="text-xl">{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </section>

      <Separator />

      <section className="grid gap-6 md:grid-cols-[1.6fr,1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BookOpenCheck className="h-5 w-5 text-primary" />
              Our story
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              We started as a small after-school coaching circle, building planners for thirty students. The more we listened, the clearer the gap became: tools tracked homework, but few amplified motivation or invited families into the celebration loop.
            </p>
            <p>
              Today, StudyCompass powers daily routines for ambitious learners, connects parents with meaningful insights, and keeps wellbeing at the centre of achievement. We iterate alongside teachers and school counsellors to make sure every feature respects the reality of busy households.
            </p>
          </CardContent>
        </Card>
        <Card className="border-primary/40 bg-primary/5">
          <CardHeader>
            <CardTitle>What guides us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {teamValues.map((value) => (
              <div key={value.title} className="rounded-lg border bg-background/60 p-3">
                <p className="font-semibold">{value.title}</p>
                <p className="text-muted-foreground">{value.details}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
