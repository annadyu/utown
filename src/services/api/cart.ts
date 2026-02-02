import http from "./http";
import type { NewOrder } from "../types";

export const cartCheck = () => {
  return http.get("/api/my-cart/exists");
};

export const cartAdd = (dishId: number, count: number) => {
  return http.post(`/api/my-cart/items`, {
    dishId,
    count,
  });
};

export const cart = () => {
  return http.get("/api/my-cart");
};

export const updatequantity = (dishId: number, quantity: number) => {
  return http.put(`/api/my-cart/items/${dishId}?quantity=${quantity}`);
};

export const deliteItem = (dishId: number) => {
  return http.delete(`/api/my-cart/items/${dishId}`);
};

export const cartClear = () => {
  return http.post(`/api/my-cart/clear`)
}

export const createOrder = (data: NewOrder) => {
  return http.post(`/api/orders`, data);
};

export const orderPay = (id: number, idempotencyKey: string) => {
  return http.post(
    `/api/orders/${id}/pay`,
    {},
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    },
  );
};

export const orderById = (id: number) => {
  return http.get(`/api/orders/${id}`);
};
