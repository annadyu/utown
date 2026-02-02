import { backButton } from "../back-button";
import { NavLink } from "react-router-dom";
import "./food-header.scss"

const FoodHeader = () => {
  const goBack = backButton();
  return (
    <div>
      <header className="food-header">
        <button onClick={goBack}>
          <img src="/src/assets/icons/arrow-left-white.svg" alt="" />
        </button>
        <div className="food-logo">
          <img src="/src/assets/icons/ut-logo.svg" alt="" />
          <img src="/src/assets/icons/Category.svg" alt="" />
        </div>
        <NavLink to="/user/notifications">
          <img src="/src/assets/icons/bell-food.svg" alt="" />
        </NavLink>
      </header>
    </div>
  );
};

export default FoodHeader;
