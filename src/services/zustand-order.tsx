import { create } from "zustand";
import { persist } from "zustand/middleware";

type OrderResponse = {
  dishId: number;
  title: string;
  price: number;
  imageUrl?: string;
  description: string;
  count: number;
  restaurantId: number;
};

type CartSummary = {
  totalDish: number;
  totalSum: number;
};

type CartStore = {
  items: OrderResponse[];
  summary: CartSummary;

  addItem: (item: OrderResponse) => void;
  changeCount: (dishId: number, delta: number) => void;
  removeItem: (dishId: number) => void;
  clearCart: () => void;

  refreshCart: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      summary: {
        totalDish: 0,
        totalSum: 0,
      },

      refreshCart: () => {
        const items = get().items;

        const totalDish = items.reduce((sum, item) => sum + item.count, 0);

        const totalSum = items.reduce(
          (sum, item) => sum + item.price * item.count,
          0,
        );

        set({
          summary: {
            totalDish,
            totalSum,
          },
        });
      },

      addItem: (item) => {
        set((state) => ({ items: [...state.items, item] }));
        get().refreshCart();
      },

      changeCount: (dishId, delta) => {
        set((state) => ({
          items: state.items
            .map((i) =>
              i.dishId === dishId ? { ...i, count: i.count + delta } : i,
            )
            .filter((i) => i.count > 0),
        }));
        get().refreshCart();
      },

      removeItem: (dishId) => {
        set((state) => ({
          items: state.items.filter((i) => i.dishId !== dishId),
        }));
        get().refreshCart();
      },

      clearCart: () =>
        set({
          items: [],
          summary: { totalDish: 0, totalSum: 0 },
        }),
    }),
    {
      name: "cart-storage",
      onRehydrateStorage: () => (state) => {
        state?.refreshCart();
      },
    },
  ),
);
