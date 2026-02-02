import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.scss";

// Lay Out
import AuthGuard from "./layouts/auth-guard";
import PrivateRoute from "./components/private-layout";
import RoleGuard from "./components/role-guard";
import RootLayout from "./layouts/root-layout";

// Pages
import MainScreen from "./pages/user/main-screen/main-screen";
import UserRegistration from "./pages/user/login-pages/registration/registration";
import UserLogin from "./pages/user/login-pages/login/login";
import Verification from "./pages/user/login-pages/verificarion/verification";
import RecoverPassword from "./pages/user/login-pages/recover-password/recover-pass";
import ResetCode from "./pages/user/login-pages/reset-code/reset-code";
import NewPassword from "./pages/user/login-pages/new-pass/new-pass";

//
import Establishment from "./pages/user/user-food/establishment/establishment";
import FoodList from "./pages/user/user-food/food-list/food-list";
import FavouritesList from "./pages/user/main/favourites-list/favourites-list";
import Payment from "./pages/user/user-food/payment/payment";
import UserCart from "./pages/user/user-food/user-cart/user-cart";
import OrderCompleate from "./pages/user/user-food/order-compleate/order-compleate";
import FoodDetails from "./pages/user/user-food/food-details/food-details";
import DishesByCategory from "./pages/user/user-food/dishes-by-category/dishes-by-category";
import MainPage from "./pages/user/main/user-main/main-page";
import Favourites from "./pages/user/main/favourites/favourites";
import UserProfile from "./pages/user/main/profile/profile";
import AccountSettings from "./pages/user/account/acc-settings/acc-settings";
import AccountEdit from "./pages/user/account/acc-edit/acc-edit";
import Info from "./pages/user/main/info/info";
import DeliteAccount from "./pages/user/account/acc-delite/acc-delite";
import Notifications from "./pages/user/notifications/notifications";
import AccPasswordEdit from "./pages/user/account/acc-password/acc-password";
import Postcode from "./pages/user/address/postcode/postcode";

// ADMIN ROUTES
import { adminRoutes } from "../src/admin/pages/routes/admin.routes";

// BUSINESS ROUTES
import BusinessScreen from "./pages/business/main-screen/main-screen";
import BusinessMain from "./pages/business/main-page/main-page";
import Schedule from "./pages/business/schedule/schedule";
import OrderTable from "./pages/business/order-table/order-table";
import OrderById from "./pages/business/order-by-id/order-by-id";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<MainScreen />} />
        <Route element={<PrivateRoute />}>
          <Route path="auth">
            <Route path="verification" element={<Verification />} />
            <Route path="registration" element={<UserRegistration />} />
            <Route path="login" element={<UserLogin />} />
            <Route path="recover-password" element={<RecoverPassword />} />
            <Route path="reset-code" element={<ResetCode />} />
            <Route path="new-pass" element={<NewPassword />} />
          </Route>
        </Route>

        <Route element={<AuthGuard />}>
          <Route element={<RoleGuard allowedRoles={["CLIENT"]} />}>
            <Route path="user">
              <Route path="establishment" element={<Establishment />} />
              <Route path="restaurant/:id" element={<FoodDetails />} />
              <Route path="category/:id" element={<DishesByCategory />} />
              <Route path="restaurants" element={<FoodList />} />
              <Route path="fav-list" element={<FavouritesList />} />
              <Route path="cart" element={<UserCart />} />
              <Route path="payment" element={<Payment />} />
              <Route path="order" element={<OrderCompleate />} />
              <Route path="main" element={<MainPage />} />
              <Route path="favourites" element={<Favourites />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="acc-settings" element={<AccountSettings />} />
              <Route path="acc-edit" element={<AccountEdit />} />
              <Route path="acc-password" element={<AccPasswordEdit />} />
              <Route path="info" element={<Info />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="acc-delite" element={<DeliteAccount />} />
              <Route path="address" element={<Postcode />} />
            </Route>
          </Route>
          <Route element={<RoleGuard allowedRoles={["RESTAURATEUR"]} />}>
          <Route path="business">
            <Route path="main-screen" element={<BusinessScreen />} />
            <Route path="main" element={<BusinessMain />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="order-table" element={<OrderTable />} />
            <Route path="order-table/:id" element={<OrderById />} />
          </Route>
          </Route>
        </Route>
        {adminRoutes}
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;
