import { NavLink } from "react-router-dom";
import "./main-screen.scss"

const MainScreen = () => {
  return (
    <div className="container main-screen">
      <img src="/src/assets/icons/Logo Container.svg" alt="" />
      <div className="screen-buttons">
        <button>
          <NavLink to="/auth/login">Log in</NavLink>
        </button>
        <button>
          <NavLink to="/auth/registration">Register</NavLink>
        </button>
      </div>
    </div>
  );
};

export default MainScreen;
