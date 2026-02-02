import "./food-list.scss";
import FoodHeader from "../../user-components/food-header/food-header";
import { NavLink } from "react-router-dom";
import ClosestList from "../closest-list/closest-list";
import GetAddress from "../../address/get-address/get-address";
import EstablishmnetList from "../../user-components/establishment-list/establishment-list";
import SearchFood from "../../user-components/food-search/food-search";
import FoodCategories from "../../user-components/food-categories/food-categories";

const FoodList = () => {
  return (
    <div className="container list">
      <FoodHeader />
      <div className="list-body">
        <GetAddress />
        <SearchFood />
        <ul className="food-promotion-list">
          <li className="food-promotion">
            <div className="promotion-container">
              <h4 className="promotion-title">Delicious coffee</h4>
              <p className="promotion-desc">
                Short promotional text -20% on everything
              </p>
            </div>
          </li>
        </ul>
        <FoodCategories />
        <div className="establishment-header">
          <h2 className="establishment-title">Establishments</h2>
          <NavLink className="more-btn" to="/user/establishment">
            More
          </NavLink>
        </div>
        <EstablishmnetList />
        <div className="establishment-header">
          <h2 className="establishment-title">Fastest delivery</h2>
          <button className="more-btn">More</button>
        </div>
        <ClosestList />
      </div>
    </div>
  );
};

export default FoodList;
