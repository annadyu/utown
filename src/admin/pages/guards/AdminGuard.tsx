import { Navigate, Outlet } from 'react-router-dom';

const AdminGuard = () => {
  const token = localStorage.getItem('accessToken');
  const storedUser = localStorage.getItem('registeredUser');

  if (!token || !storedUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const user = JSON.parse(storedUser);
  if (!user.user.roles.includes('ADMIN')) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};

export default AdminGuard;
