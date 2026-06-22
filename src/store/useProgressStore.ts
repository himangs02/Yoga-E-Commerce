import { create } from "zustand";

interface ProgressState {
  currentProgramId: string | null;
  currentLessonIndex: number;
  completedLessons: Set<string>;
  setCurrentProgram: (programId: string) => void;
  setCurrentLesson: (index: number) => void;
  markLessonComplete: (lessonId: string) => void;
  reset: () => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  currentProgramId: null,
  currentLessonIndex: 0,
  completedLessons: new Set(),
  setCurrentProgram: (programId) => set({ currentProgramId: programId }),
  setCurrentLesson: (index) => set({ currentLessonIndex: index }),
  markLessonComplete: (lessonId) =>
    set((state) => ({
      completedLessons: new Set(state.completedLessons).add(lessonId),
    })),
  reset: () =>
    set({
      currentProgramId: null,
      currentLessonIndex: 0,
      completedLessons: new Set(),
    }),
}));
