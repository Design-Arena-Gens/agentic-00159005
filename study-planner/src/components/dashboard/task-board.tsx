"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CheckCircle2, Clock4, ListChecks, PlusCircle, Trash2 } from "lucide-react";

import { usePlanner } from "@/components/providers/planner-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PlannerTask, Priority } from "@/lib/types";

const statusOptions: PlannerTask["status"][] = ["pending", "in-progress", "completed"];
const priorityOptions: Priority[] = ["low", "medium", "high"];

const emptyTask: Omit<PlannerTask, "id"> = {
  title: "",
  subject: "",
  dueDate: new Date().toISOString().slice(0, 10),
  type: "assignment",
  status: "pending",
  priority: "medium",
  notes: "",
};

export function TaskBoard() {
  const { state, addTask, updateTask, deleteTask } = usePlanner();
  const [form, setForm] = useState(emptyTask);
  const [activeTab, setActiveTab] = useState<PlannerTask["status"]>("pending");

  const filteredTasks = state.tasks.filter((task) =>
    activeTab === "completed" ? task.status === "completed" : task.status === activeTab,
  );

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    addTask(form);
    setForm(emptyTask);
  };

  const handleStatusChange = (task: PlannerTask, status: PlannerTask["status"]) => {
    updateTask({ ...task, status });
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-xl">
            <ListChecks className="h-5 w-5 text-primary" />
            Study Pipeline
          </CardTitle>
          <Badge variant="secondary">
            {state.tasks.filter((task) => task.status !== "completed").length} active
          </Badge>
        </div>
        <CardDescription>
          Plan assignments, monitor status, and keep everything moving on pace.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 rounded-lg border p-4 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-3">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Chemistry lab write-up"
                value={form.title}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, title: event.target.value }))
                }
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="Subject or course"
                  value={form.subject}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, subject: event.target.value }))
                  }
                />
              </div>
              <div>
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, type: value as PlannerTask["type"] }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="assignment">Assignment</SelectItem>
                    <SelectItem value="task">Study Task</SelectItem>
                    <SelectItem value="reminder">Reminder</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Input
                id="notes"
                placeholder="Add any quick context"
                value={form.notes ?? ""}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, notes: event.target.value }))
                }
              />
            </div>
          </div>
          <div className="lg:col-span-2 space-y-3">
            <div>
              <Label htmlFor="dueDate">Due date</Label>
              <Input
                id="dueDate"
                type="date"
                value={form.dueDate.slice(0, 10)}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, dueDate: event.target.value }))
                }
              />
            </div>
            <div>
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(value) =>
                  setForm((prev) => ({ ...prev, priority: value as Priority }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorityOptions.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full" onClick={handleSubmit}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add to plan
            </Button>
          </div>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as PlannerTask["status"])}
        >
          <TabsList className="w-full justify-start">
            {statusOptions.map((status) => (
              <TabsTrigger key={status} value={status} className="capitalize">
                {status.replace("-", " ")}
              </TabsTrigger>
            ))}
          </TabsList>
          {statusOptions.map((status) => (
            <TabsContent key={status} value={status} className="space-y-3">
              {filteredTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Nothing here yet — add a new item above.
                </p>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex flex-col gap-3 rounded-lg border bg-card/30 p-3 transition hover:bg-card/60 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold">{task.title}</h4>
                        <Badge
                          variant={
                            task.priority === "high"
                              ? "destructive"
                              : task.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{task.subject}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock4 className="h-3 w-3" />
                          Due {format(new Date(task.dueDate), "MMM d")}
                        </span>
                        {task.notes ? <span>{task.notes}</span> : null}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select
                        value={task.status}
                        onValueChange={(value) =>
                          handleStatusChange(task, value as PlannerTask["status"])
                        }
                      >
                        <SelectTrigger className="w-36 capitalize">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((option) => (
                            <SelectItem key={option} value={option} className="capitalize">
                              {option.replace("-", " ")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleStatusChange(task, "completed")}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
