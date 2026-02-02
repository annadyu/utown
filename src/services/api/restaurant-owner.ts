import http from "./http";

export const restaurantOwner = (userId: number) => {
  return http.get(`/api/restaurant-owner/restaurants`, {
    params: { userId },
  });
};

export const toggleStatus = (id: number) => {
  return http.patch(`/api/restaurant-owner/restaurants/${id}/toggle-status`);
};

type WorkingHours = {
  dayOfWeek: number;
  start: string;
  end: string;
  dayOff: boolean;
};

export const WorkingHoursCreate = (id: number, data: WorkingHours) => {
  return http.post(
    `/api/restaurant-owner/restaurants/${id}/operating-modes`,
    data,
  );
};

export const UpdateWorkingHours = (
  id: number,
  modeId: number,
  data: WorkingHours,
) => {
  return http.put(
    `/api/restaurant-owner/restaurants/${id}/operating-modes/${modeId}`,
    data,
  );
};

export const getWorkingHours = (id: number) => {
  return http.get(`/api/restaurant-owner/restaurants/${id}/operating-modes`);
};

export const comletedOrders = (restaurantId: number) => {
  return http.get(`/api/orders/restaurant/${restaurantId}/status/DELIVERED`, {
    params: {
      page: 0,
      size: 1,
      sort: "createdAt,desc",
    },
  });
};

export const activeOrders = (restaurantId: number) => {
  return http.get(`/api/orders/restaurant/${restaurantId}/active`);
};

export const allOrders = (restaurantId: number) => {
  return http.get(`/api/orders/restaurant/${restaurantId}`, {
    params: {
      page: 0,
      size: 1,
      sort: "createdAt,desc",
    },
  });
};

export const getOrderById = (id:number) => {
  return http.get (`/api/orders/${id}`)
}