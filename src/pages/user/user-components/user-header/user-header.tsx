import "./user-header.scss"
import { NavLink } from "react-router-dom";

const UserHeader = () => {
  return (
    <div className="user-header">
      <img className="logo" src="/src/assets/icons/logo.svg" alt="" />
      <NavLink to="/user/notifications" className="header-button">
        <img src="/src/assets/icons/white-bell.svg" alt="" />
      </NavLink>
    </div>
  );
};

export default UserHeader;
