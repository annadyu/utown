import { useEffect, useState } from "react";
import { closestRestaurants } from "../../../../services/api/orders.api";
import type { FoodListProps } from "../../../../services/types";
import FoodPage from "../food-page/food-page";
import { NavLink } from "react-router-dom";

const ClosestList = () => {
  const city = localStorage.getItem("selectedCity");
  const [closeRestaurants, setCloseRestaurants] = useState<FoodListProps[]>([]);

  useEffect(() => {
    const getClosestRestaurant = async () => {
      if (!city) return;
      try {
        const response = await closestRestaurants(city);
        setCloseRestaurants(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    getClosestRestaurant();
  }, [city]);
  return (
    <div className="closest-container"> 
      <ul className="closest-list">
        {closeRestaurants.map((r) => (
          <li className="closest" key={r.id}>
            <NavLink to={`/user/restaurant/${r.id}`}>
              <FoodPage
                id={r.id}
                minOrderAmount={r.minOrderAmount}
                title={r.title}
                imageUrl={r.imageUrl}
                description={r.description}
                deliveryTime={r.deliveryTime}
              />
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClosestList;
