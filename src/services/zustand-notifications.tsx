import { create } from "zustand";
import type { Notification } from "./types";

type NotificationsStore = {
  notifications: Notification[];
  addNotification: (n: Notification) => void;
  setNotifications: (n: Notification[]) => void;
};

export const notificationsStore = create<NotificationsStore>((set) => ({
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [...state.notifications, notification],
    })),
  setNotifications: (notifications) => set({ notifications }),
}));
