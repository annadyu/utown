import "./profile.scss";
import AccountHeader from "../../user-components/acc-header/acc-header";
import UserFooter from "../../user-components/user-footer/user-footer";
import { logOut } from "../../../../services/api/auth.api";
import { LoginUser } from "../../../../services/zustand";
import { NavLink } from "react-router-dom";

const UserProfile = () => {
  const { user, clearUser } = LoginUser();
  const onLogOut = async () => {
    if (!user?.refreshToken) return;

    try {
      await logOut(user.refreshToken);
    } finally {
      clearUser();
    }
  };
  return (
    <div className="container profile">
      <div className="profile-container">
        <AccountHeader />
        <h1 className="profile-greeting">Hello, {user?.user.fullName}!</h1>
        <nav>
          <div className=" profile-delivery">
            <NavLink to="/user/restaurants" className="profile-btn ">
              Food
            </NavLink>
          </div>
          <div className="profile-connections">
            <button className="profile-btn ">Connection</button>
          </div>
          <div className="profile-services">
            <button className="profile-btn ">Services</button>
          </div>
          <div className="profile-jobs">
            <button className="profile-btn ">Jobs</button>
          </div>
        </nav>
        <ul className="menu">
          <NavLink to="/user/acc-settings">
            <li className="menu-item menu-account">Account</li>
          </NavLink>
          <NavLink to="/user/info">
            <li className="menu-item menu-info">Information</li>
          </NavLink>
          <NavLink to="/user/favourites">
            <li className="menu-item menu-fav">Favourites</li>
          </NavLink>
          <li className="menu-item menu-support">Contact Support</li>
          <li className="menu-item">
            <button className="log-out" onClick={onLogOut}>
              Log Out
            </button>
          </li>
        </ul>
      </div>
      <UserFooter />
    </div>
  );
};

export default UserProfile;
