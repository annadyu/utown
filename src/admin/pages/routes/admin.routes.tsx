import { Route } from 'react-router-dom';
import AdminLayout from '../../layout/AdminLayout';
import AdminClientsPage from '../../pages/clients/AdminClientsPage';
import AdminEstablishmentsPage from '../../pages/establishments/AdminEstablishmentsPage';
import AdminOrdersPage from '../../pages/orders/AdminOrdersPage';
import AdminLoginPage from '../../pages/login/AdminLoginPage';
import AdminGuard from '../guards/AdminGuard';
import AdminAddClientPage from '../../pages/clients/add/AdminAddClientPage';
import AdminEditClientPage from '../../pages/clients/edit/AdminEditClientPage';

export const adminRoutes = (
  <>
    <Route path="admin/login" element={<AdminLoginPage />} />

    <Route element={<AdminGuard />}>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminClientsPage />} />
        <Route path="clients">
          <Route index element={<AdminClientsPage />} />
          <Route path="add" element={<AdminAddClientPage />} />
           <Route path="edit/:id" element={<AdminEditClientPage />} />
        </Route>

        <Route path="establishments" element={<AdminEstablishmentsPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
      </Route>
    </Route>
  </>
);
