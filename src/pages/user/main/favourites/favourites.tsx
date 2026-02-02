import "./favourites.scss";
import HeaderWhite from "../../user-components/header-white/header-white";
import { NavLink } from "react-router-dom";
import UserFooter from "../../user-components/user-footer/user-footer";
import { getResFavourites } from "../../../../services/api/orders.api";
import type { FoodListProps } from "../../../../services/types";
import { useEffect, useState } from "react";
import EstablishmnetList from "../../user-components/establishment-list/establishment-list";
import type { FavouriteResponse } from "../../../../services/types";


const Favourites = () => {
  const [favRestaurants, setFavRestaurants] = useState<FoodListProps[]>([]);

  useEffect(() => {
    const loadFavourites = async () => {
      try {
        const response = await getResFavourites();
         const restaurants = response.data.map(
        (fav: FavouriteResponse) => fav.restaurant
      );
        setFavRestaurants(restaurants);
      } catch (error) {
        console.log(error);
      }
    };
    loadFavourites();
  }, []);
  return (
    <div className="container favourites-container">
      <HeaderWhite />
      <div className="favourites">
        <h1>Your Favourites</h1>
        <div className="delivery-box">
          <h2>Food Delivery</h2>
          <NavLink to="/user/fav-list" className="more-btn">
            More
          </NavLink>
        </div>
        <EstablishmnetList favRestaurants={favRestaurants}/>
      </div>
      <UserFooter />
    </div>
  );
};

export default Favourites;
