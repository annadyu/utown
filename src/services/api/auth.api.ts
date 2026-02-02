import http from "./http";

export const refreshToken = (refreshToken: string) => {
  return http.get("/api/auth/refresh", {
    data: {
      refreshToken,
    },
  });
};

export const login = (username: string, password: string) => {
  return http.post("/api/auth/login", {
    username,
    password,
  });
};

export const signup = (
  username: string,
  password: string,
  firstName: string,
  lastName: string,
  role: string,
) => {
  return http.post("/api/auth/register", {
    username,
    password,
    firstName,
    lastName,
    role,
  });
};

export const code = (username: string) => {
  return http.post("/api/auth/password/forgot", {
    username,
  });
};

export const reset = (username: string, code: string, newPassword: string) => {
  return http.post("/api/auth/password/reset", {
    username,
    code,
    newPassword,
  });
};

export const checkUsername = (username: string) => {
  return http.get(`/api/users/check-username`, {
    params: {
      username,
    },
  });
};
export const logOut = (refreshToken: string) => {
  return http.post(`/api/auth/logout?refreshToken=${refreshToken}`);
};

export const editProfile = (fullName: string, defaultAddress: number) => {
  return http.put(`/api/users/profile`, {
    fullName,
    defaultAddress,
  });
};

export const changePassForLogined = (
  oldPassword: string,
  newPassword: string,
  confirmPassword: string,
) => {
  return http.post(`/api/auth/password/change`, {
    oldPassword,
    newPassword,
    confirmPassword,
  });
};

export const deliteAccount = (password: string) => {
  return http.delete(`/api/users/profile`, {
    data: {
      password,
    },
  });
};