import { Navigate, Outlet } from "react-router-dom";
import { LoginUser } from "../services/zustand";
import type { UserRole } from "../services/types";

type Roles = {
  allowedRoles: UserRole[];
};

const RoleGuard = ({ allowedRoles }: Roles) => {
  const { user } = LoginUser();

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  const activeRole = user.user.roles.some((role) =>
    allowedRoles.includes(role)
  );

  if (!activeRole) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleGuard;
