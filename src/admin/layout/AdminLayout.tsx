// Temporary admin layout used only for UI development.
// Authentication & role guards will be added later.

import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/Sidebar/AdminSidebar';
import AdminHeader from '../components/Header/AdminHeader';

import './AdminLayout.scss';

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      {/* Left navigation sidebar */}
      <AdminSidebar />

      {/* Right side: header + page content */}
      <div className="admin-layout__content">
        <AdminHeader />

        {/* Page content rendered here (Clients, Orders, etc.) */}
        <main className="admin-layout__page">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
