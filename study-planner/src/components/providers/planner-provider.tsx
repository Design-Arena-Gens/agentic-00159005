"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { v4 as uuid } from "uuid";

import type {
  DailyMetric,
  PlannerReminder,
  PlannerState,
  PlannerTask,
  StudySession,
} from "@/lib/types";

type PlannerAction =
  | { type: "ADD_TASK"; payload: Omit<PlannerTask, "id"> }
  | { type: "UPDATE_TASK"; payload: PlannerTask }
  | { type: "DELETE_TASK"; payload: { id: string } }
  | { type: "ADD_SESSION"; payload: Omit<StudySession, "id"> }
  | { type: "UPDATE_SESSION"; payload: StudySession }
  | { type: "ADD_REMINDER"; payload: Omit<PlannerReminder, "id"> }
  | { type: "UPDATE_REMINDER"; payload: PlannerReminder }
  | { type: "ADD_METRIC"; payload: DailyMetric }
  | { type: "SET_WEEKLY_GOAL"; payload: number }
  | { type: "SET_STUDY_DURATION"; payload: number }
  | { type: "HYDRATE"; payload: PlannerState };

const initialState: PlannerState = {
  tasks: [],
  sessions: [],
  reminders: [],
  dailyMetrics: [],
  weeklyGoalHours: 20,
  preferredStudyDuration: 45,
};

const PlannerContext = createContext<{
  state: PlannerState;
  addTask: (task: Omit<PlannerTask, "id">) => void;
  updateTask: (task: PlannerTask) => void;
  deleteTask: (id: string) => void;
  addSession: (session: Omit<StudySession, "id">) => void;
  updateSession: (session: StudySession) => void;
  addReminder: (reminder: Omit<PlannerReminder, "id">) => void;
  updateReminder: (reminder: PlannerReminder) => void;
  addDailyMetric: (metric: DailyMetric) => void;
  setWeeklyGoalHours: (hours: number) => void;
  setPreferredStudyDuration: (minutes: number) => void;
} | null>(null);

function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, { ...action.payload, id: uuid() }] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task,
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };
    case "ADD_SESSION":
      return {
        ...state,
        sessions: [...state.sessions, { ...action.payload, id: uuid() }],
      };
    case "UPDATE_SESSION":
      return {
        ...state,
        sessions: state.sessions.map((session) =>
          session.id === action.payload.id ? action.payload : session,
        ),
      };
    case "ADD_REMINDER":
      return {
        ...state,
        reminders: [...state.reminders, { ...action.payload, id: uuid() }],
      };
    case "UPDATE_REMINDER":
      return {
        ...state,
        reminders: state.reminders.map((reminder) =>
          reminder.id === action.payload.id ? action.payload : reminder,
        ),
      };
    case "ADD_METRIC": {
      const existingIndex = state.dailyMetrics.findIndex(
        (metric) => metric.date === action.payload.date,
      );
      const nextMetrics = [...state.dailyMetrics];
      if (existingIndex >= 0) {
        nextMetrics[existingIndex] = action.payload;
      } else {
        nextMetrics.push(action.payload);
      }
      return { ...state, dailyMetrics: nextMetrics };
    }
    case "SET_WEEKLY_GOAL":
      return { ...state, weeklyGoalHours: action.payload };
    case "SET_STUDY_DURATION":
      return { ...state, preferredStudyDuration: action.payload };
    case "HYDRATE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const STORAGE_KEY = "study-planner-state-v1";

export function PlannerProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(plannerReducer, initialState);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as PlannerState;
        dispatch({ type: "HYDRATE", payload: parsed });
      } catch (error) {
        console.error("Failed to hydrate planner state", error);
      }
    } else {
      const seedTasks: PlannerTask[] = [
        {
          id: uuid(),
          title: "Biology revision - Ecosystems",
          subject: "Biology",
          dueDate: new Date().toISOString(),
          type: "assignment",
          status: "in-progress",
          priority: "high",
          notes: "Focus on food chains and trophic levels.",
        },
        {
          id: uuid(),
          title: "Math practice test",
          subject: "Mathematics",
          dueDate: new Date(Date.now() + 3 * 86400000).toISOString(),
          type: "task",
          status: "pending",
          priority: "medium",
          notes: "Chapter 7 & 8 mixed questions.",
        },
      ];

      const seedState: PlannerState = {
        ...initialState,
        tasks: seedTasks,
        reminders: [
          {
            id: uuid(),
            title: "Parent review meeting",
            scheduledFor: new Date(Date.now() + 2 * 86400000).toISOString(),
            channel: "email",
            notes: "Share weekly progress snapshot.",
            completed: false,
          },
        ],
        dailyMetrics: [
          {
            id: uuid(),
            date: new Date().toISOString().slice(0, 10),
            focusLevel: 7,
            energyLevel: 6,
            mood: "balanced",
            reflection: "Felt steady progress on assignments.",
          },
        ],
        sessions: [],
      };

      dispatch({ type: "HYDRATE", payload: seedState });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTask = useCallback(
    (task: Omit<PlannerTask, "id">) =>
      dispatch({ type: "ADD_TASK", payload: task }),
    [],
  );

  const updateTask = useCallback(
    (task: PlannerTask) => dispatch({ type: "UPDATE_TASK", payload: task }),
    [],
  );

  const deleteTask = useCallback(
    (id: string) => dispatch({ type: "DELETE_TASK", payload: { id } }),
    [],
  );

  const addSession = useCallback(
    (session: Omit<StudySession, "id">) =>
      dispatch({ type: "ADD_SESSION", payload: session }),
    [],
  );

  const updateSession = useCallback(
    (session: StudySession) =>
      dispatch({ type: "UPDATE_SESSION", payload: session }),
    [],
  );

  const addReminder = useCallback(
    (reminder: Omit<PlannerReminder, "id">) =>
      dispatch({ type: "ADD_REMINDER", payload: reminder }),
    [],
  );

  const updateReminder = useCallback(
    (reminder: PlannerReminder) =>
      dispatch({ type: "UPDATE_REMINDER", payload: reminder }),
    [],
  );

  const addDailyMetric = useCallback(
    (metric: DailyMetric) => dispatch({ type: "ADD_METRIC", payload: metric }),
    [],
  );

  const setWeeklyGoalHours = useCallback(
    (hours: number) =>
      dispatch({ type: "SET_WEEKLY_GOAL", payload: hours }),
    [],
  );

  const setPreferredStudyDuration = useCallback(
    (minutes: number) =>
      dispatch({ type: "SET_STUDY_DURATION", payload: minutes }),
    [],
  );

  const value = useMemo(
    () => ({
      state,
      addTask,
      updateTask,
      deleteTask,
      addSession,
      updateSession,
      addReminder,
      updateReminder,
      addDailyMetric,
      setWeeklyGoalHours,
      setPreferredStudyDuration,
    }),
    [
      state,
      addTask,
      updateTask,
      deleteTask,
      addSession,
      updateSession,
      addReminder,
      updateReminder,
      addDailyMetric,
      setWeeklyGoalHours,
      setPreferredStudyDuration,
    ],
  );

  return (
    <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
  );
}

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) {
    throw new Error("usePlanner must be used within PlannerProvider");
  }
  return ctx;
}
