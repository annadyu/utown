import "./acc-settings.scss";
import { NavLink } from "react-router-dom";
import UserFooter from "../../user-components/user-footer/user-footer";
import AccountHeader from "../../user-components/acc-header/acc-header";
import { LoginUser } from "../../../../services/zustand";

const AccountSettings = () => {
  const { user } = LoginUser();

  return (
    <div className="container acc-page">
      <AccountHeader />
      <div className="acc-settings">
        <h1 className="user-title">Account Settings</h1>
        <div className="settings-name">
          <div className="settings-img_box">
            <img src="/src/assets/icons/user.svg" alt="" />
          </div>
          <h4>{user?.user.fullName}</h4>
        </div>
        <div className="settings-nav">
          <NavLink to="/user/acc-edit">
            <div className="">
              Edit Personal Information
              <img src="/src/assets/icons/arrow-right-white.svg" alt="" />
            </div>
          </NavLink>
          <NavLink to="/user/acc-password">
            <div className="">
              Password
              <img src="/src/assets/icons/arrow-right-white.svg" alt="" />
            </div>
          </NavLink>
        </div>
        <NavLink to="/user/acc-delite" className="delite-acc">Delete Account</NavLink>
      </div>
      <UserFooter />
    </div>
  );
};

export default AccountSettings;
