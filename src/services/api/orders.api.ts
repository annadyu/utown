import http from "./http";
import type { AdvancedSearchFilters } from "../types";

export const getRestaurants = (page = 0) =>
  http.get("/api/public/restaurants", {
    params: {
      page,
      size: 10,
      sort: "createdAt,desc",
    },
  });

export const closestRestaurants = (city: string) => {
  return http.get(`/api/public/restaurants/city/${city}`);
};

export const getRestaurantByID = (id: number) =>
  http.get(`/api/public/restaurants/${id}`);

export const categories = (page = 0) =>
  http.get("/api/categories", {
    params: {
      page,
      size: 10,
      sort: "createdAt,desc",
    },
  });

export const categoriesByID = (id: number) =>
  http.get(`/api/categories/restaurant/${id}`, {
    params: {
      page: 0,
      size: 10,
      sort: "createdAt,desc",
    },
  });

export const dishesByID = (id: number) =>
  http.get(`/api/dishes/category/${id}`, {
    params: {
      page: 0,
      size: 10,
      sort: "createdAt,desc",
    },
  });

export const dishesByResAndId = (restaurantID: number, categoryID: number) =>
  http.get(`/api/dishes/restaurant/${restaurantID}/category/${categoryID}`, {
    params: {
      page: 0,
      size: 10,
      sort: "createdAt,desc",
    },
  });

export const searchDish = (title: string) => {
  return http.get(`/api/dishes/search`, {
    params: {
      title,
      page: 0,
      size: 1,
      sort: "createdAt,desc",
    },
  });
};

export const search = (title: string) => {
  return http.get(`/api/public/restaurants/search`, {
    params: {
      title,
      page: 0,
      size: 1,
      sort: "createdAt,desc",
    },
  });
};

export const searchAdvanced = (
  title: string,
  params: AdvancedSearchFilters,
) => {
  const cleanParams = Object.fromEntries(
    Object.entries({
      title,
      page: 0,
      size: 1,
      sort: "createdAt,desc",
      ...params,
    }).filter(([, v]) => v !== undefined && v !== ""),
  );

  return http.get("/api/public/restaurants/search/advanced", {
    params: cleanParams,
  });
};

export const addFavouriteRest = (restaurantId: number) => {
  return http.post(`/api/favorites/restaurants/${restaurantId}`, {
    restaurantId,
  });
};

export const removeFavouriteRest = (restaurantId: number) => {
  return http.delete(`/api/favorites/restaurants/${restaurantId}`, {
    data: {
      restaurantId,
    },
  });
};

export const checkFavourites = (restaurantId: number) => {
  return http.get(`/api/favorites/restaurants/${restaurantId}/is-favorite`);
};

export const getResFavourites = () => {
  return http.get(`/api/favorites`);
};
