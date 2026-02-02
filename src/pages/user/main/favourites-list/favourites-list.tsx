import "./favourites-list.scss";
import HeaderWhite from "../../user-components/header-white/header-white";
import { NavLink } from "react-router-dom";
import UserFooter from "../../user-components/user-footer/user-footer";
import { getResFavourites } from "../../../../services/api/orders.api";
import type { FoodListProps } from "../../../../services/types";
import type { FavouriteResponse } from "../../../../services/types";
import { useEffect, useState } from "react";

const FavouritesList = () => {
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
    <div className="container fav-list">
      <HeaderWhite />
      <div className="fav-container">
        <h1>Your Favourites</h1>
        <ul>
          {favRestaurants.map((r) => (
            <li key={r.id}>
              <NavLink to={`/user/restaurant/${r.id}`}>
                <div>
                  <img src={r.imageUrl} alt={r.title} />
                  <div className="establishment-details">
                    <div>
                      <h3>{r.title}</h3>
                      <p>{r.description}</p>
                    </div>
                    <div className="time">{r.deliveryTime}</div>
                  </div>
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <UserFooter />
    </div>
  );
};

export default FavouritesList;
