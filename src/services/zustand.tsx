import { create } from "zustand";

type AuthResponse = {
  token: string;
  refreshToken: string;
  user: {
    id: number;
    username: string;
    fullName: string;
    isActive: boolean;
    defaultAddress: string | null;
    roles: Array<"CLIENT" | "RESTAURATEUR" | "ADMIN">;
    createdAt: string;
    updatedAt: string;
  };
};

type AuthStore = {
  user: AuthResponse | null;
  setUser: (data: AuthResponse) => void;
  updateUser: (user: AuthResponse["user"]) => void;
  clearUser: () => void;
};

const InitialUser = (): AuthResponse | null => {
  const stored = localStorage.getItem("registeredUser");
  return stored ? JSON.parse(stored) : null;
};

export const LoginUser = create<AuthStore>((set) => ({
  user: InitialUser(),

  setUser: (data: AuthResponse) => {
    set({ user: data });
    localStorage.setItem("registeredUser", JSON.stringify(data));
  },
  
  updateUser: (updatedUser) =>
    set((state) => {
      if (!state.user) return state;

      const newState = {
        ...state,
        user: {
          ...state.user,
          user: updatedUser,
        },
      };

      localStorage.setItem("registeredUser", JSON.stringify(newState.user));
      return newState;
    }),

  clearUser: () => {
    set({ user: null });
    localStorage.removeItem("registeredUser");
  },
}));

