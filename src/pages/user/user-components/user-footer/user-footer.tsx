import "./user-footer.scss";
import { NavLink } from "react-router-dom";

const UserFooter = () => {
  return (
    <footer className="user-footer">
      <ul>
        <li>
          <NavLink to="/user/main">
            <div className="footer-home">
              <div className="footer-title">Home</div>
            </div>
          </NavLink>
        </li>
        <li>
          <NavLink to="/user/favourites">
            <div className="footer-favourites">
              <div className="footer-title">Favourites</div>
            </div>
          </NavLink>
        </li>
        <li>
          <NavLink to="/user/profile">
            <div className="footer-profile">
              <div className="footer-title">Profile</div>
            </div>
          </NavLink>
        </li>
      </ul>
    </footer>
  );
};

export default UserFooter;
