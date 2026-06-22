import { create } from "zustand";

interface AuthState {
  userId: string | null;
  role: "USER" | "ADMIN" | null;
  isAuthenticated: boolean;
  setAuth: (userId: string, role: "USER" | "ADMIN") => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  role: null,
  isAuthenticated: false,
  setAuth: (userId, role) => set({ userId, role, isAuthenticated: true }),
  clearAuth: () => set({ userId: null, role: null, isAuthenticated: false }),
}));
