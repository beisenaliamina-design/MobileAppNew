import { create } from "zustand";
import { AuthState, User } from "../type";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setIsLoading: (loading) => set({ isLoading: loading }),
  setUser: (user: User | null) => set({ user }),
})); 