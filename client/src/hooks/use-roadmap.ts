import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// ==========================================
// API Hooks
// ==========================================

export function useRoadmap() {
  return useQuery({
    queryKey: [api.roadmap.list.path],
    queryFn: async () => {
      const res = await fetch(api.roadmap.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch roadmap");
      return api.roadmap.list.responses[200].parse(await res.json());
    },
  });
}

// ==========================================
// Progress State Management (Local Storage)
// ==========================================

interface ProgressState {
  completedTaskIds: number[];
  toggleTask: (taskId: number) => void;
  isTaskCompleted: (taskId: number) => boolean;
  getProgress: (totalTasks: number) => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedTaskIds: [],
      toggleTask: (taskId) =>
        set((state) => {
          const isCompleted = state.completedTaskIds.includes(taskId);
          return {
            completedTaskIds: isCompleted
              ? state.completedTaskIds.filter((id) => id !== taskId)
              : [...state.completedTaskIds, taskId],
          };
        }),
      isTaskCompleted: (taskId) => get().completedTaskIds.includes(taskId),
      getProgress: (totalTasks) => {
        if (totalTasks === 0) return 0;
        return Math.round((get().completedTaskIds.length / totalTasks) * 100);
      },
    }),
    {
      name: "enrollment_guide_progress",
    }
  )
);
