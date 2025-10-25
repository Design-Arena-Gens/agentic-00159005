"use client";

import { useMemo, useState } from "react";
import { format, isPast } from "date-fns";
import { AlarmPlus, BellRing, CalendarDays } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PlannerReminder } from "@/lib/types";

const reminderTemplate: Omit<PlannerReminder, "id"> = {
  title: "",
  scheduledFor: new Date(Date.now() + 3600000).toISOString().slice(0, 16),
  channel: "email",
  notes: "",
  completed: false,
};

export function RemindersPanel() {
  const { state, addReminder, updateReminder } = usePlanner();
  const [form, setForm] = useState(reminderTemplate);

  const upcoming = useMemo(
    () =>
      state.reminders
        .slice()
        .sort(
          (a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime(),
        ),
    [state.reminders],
  );

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    addReminder(form);
    setForm(reminderTemplate);
  };

  return (
    <Card className="h-full">
      <CardHeader className="space-y-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          <BellRing className="h-5 w-5 text-primary" />
          Smart Reminders
        </CardTitle>
        <CardDescription>
          Keep assignments visible and involve guardians with timely notifications.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="rounded-xl border p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <AlarmPlus className="h-4 w-4 text-primary" />
            <h4 className="text-sm font-semibold">Create reminder</h4>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[2fr,1fr]">
            <div className="space-y-3">
              <div>
                <Label htmlFor="reminderTitle">Headline</Label>
                <Input
                  id="reminderTitle"
                  placeholder="e.g. Share progress update with parents"
                  value={form.title}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="reminderNotes">Notes</Label>
                <Input
                  id="reminderNotes"
                  placeholder="Add talking points or resources"
                  value={form.notes ?? ""}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, notes: event.target.value }))
                  }
                />
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <Label htmlFor="reminderDate" className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  Schedule
                </Label>
                <Input
                  id="reminderDate"
                  type="datetime-local"
                  value={form.scheduledFor.slice(0, 16)}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, scheduledFor: event.target.value }))
                  }
                />
              </div>
              <div>
                <Label>Channel</Label>
                <Select
                  value={form.channel}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, channel: value as PlannerReminder["channel"] }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="push">Push</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <Button className="mt-3 w-full" onClick={handleSubmit}>
            Schedule reminder
          </Button>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold">Upcoming notifications</h4>
          {upcoming.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              Add reminders to keep everyone aligned with key milestones.
            </p>
          ) : (
            upcoming.map((reminder) => {
              const overdue = isPast(new Date(reminder.scheduledFor)) && !reminder.completed;
              return (
                <div
                  key={reminder.id}
                  className="flex flex-col gap-2 rounded-lg border bg-card/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{reminder.title}</p>
                      <Badge
                        variant={overdue ? "destructive" : reminder.completed ? "secondary" : "outline"}
                      >
                        {reminder.channel.toUpperCase()}
                      </Badge>
                    </div>
                    {reminder.notes ? (
                      <p className="text-xs text-muted-foreground">{reminder.notes}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{format(new Date(reminder.scheduledFor), "MMM d, HH:mm")}</span>
                    <Button
                      size="sm"
                      variant={reminder.completed ? "outline" : "default"}
                      onClick={() =>
                        updateReminder({ ...reminder, completed: !reminder.completed })
                      }
                    >
                      {reminder.completed ? "Mark pending" : "Completed"}
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
