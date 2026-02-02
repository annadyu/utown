import { Outlet, Navigate } from "react-router-dom";
import { LoginUser } from "../services/zustand";

const PrivateRoute = () => {
  const { user } = LoginUser();
  console.log("PrivateRoute user:", user);
  return user ? <Navigate to="/user/main" replace /> : <Outlet />;
};

export default PrivateRoute;
