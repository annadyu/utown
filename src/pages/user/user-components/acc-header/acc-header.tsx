import "./acc-header.scss";
import { NavLink } from "react-router-dom";
import { backButton } from "../back-button";

const AccountHeader = () => {
  const goBack = backButton()
  return (
    <header className="acc-header">
      <button onClick={goBack}>
        <img src="/src/assets/icons/arrow-left-white.svg" alt="" />
      </button>
      <img className="acc-logo" src="/src/assets/icons/logo.svg" alt="" />
      <NavLink to="/user/notifications">
        <img src="/src/assets/icons/bell-white.svg" alt="" />
      </NavLink>
    </header>
  );
};

export default AccountHeader;
