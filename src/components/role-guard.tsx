import { Navigate, Outlet } from "react-router-dom";
import { LoginUser } from "../services/zustand";

type Roles = {
  allowedRoles: Array<"CLIENT" | "RESTAURATEUR" | "ADMIN">;
};

const RoleGuard = ({ allowedRoles }: Roles) => {
  const { user } = LoginUser();

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  const roles = user.user?.roles || [];

  const activeRole = roles.some((role) => allowedRoles.includes(role));

  if (!activeRole) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleGuard;
