import http from "./http";

export const myNotifications = (page = 0) => {
  return http.get(`/api/notifications/my-notifications`, {
    params: {
      page,
      size: 10,
      sort: "createdAt,desc",
    },
  });
};

export const notifications = (title: string, text: string, userId: string) => {
  return http.post(`/api/notifications`, {
    title,
    text,
    userId,
  });
};



export const notificationsSuccess = (page = 0) => {
  return http.get(`/api/notifications/successful`, {
    params: {
      page,
      size: 10,
      sort: "createdAt,desc",
    },
  });
};
export const notificationsFailed = (page = 0) => {
  return http.get(`/api/notifications/failed`, {
    params: {
      page,
      size: 10,
      sort: "createdAt,desc",
    },
  });
};
