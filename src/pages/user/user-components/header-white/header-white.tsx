import { backButton } from "../back-button";
import { NavLink } from "react-router-dom";
import "./header-white.scss"

const HeaderWhite = () => {
  const goBack = backButton();

  return (
    <header className="header-white">
      <button onClick={goBack}>
        <img src="/src/assets/icons/arrow-left.svg" alt="" />
      </button>
      <div className="food-logo">
        <img src="/src/assets/icons/logo-color.svg" alt="" />
      </div>
        <NavLink to="/user/notifications" className="header-button">
          <img src="/src/assets/icons/bell.svg" alt="" />
        </NavLink>
    </header>
  );
};

export default HeaderWhite;
