import { Navigate, Outlet } from "react-router-dom";
import { LoginUser } from "../services/zustand";
// import { useEffect } from "react";
// import { SocketConnect } from "../components/socket";

const AuthGuard = () => {
  const { user } = LoginUser();

  // useEffect(() => {
  //   if (user?.token && user?.user.id) {
  //     SocketConnect(user.token, user.user.id);
  //   }
  // }, [user])

  if  (!user?.user.id || !user?.token) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
