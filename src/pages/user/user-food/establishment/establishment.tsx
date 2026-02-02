import "./establishment.scss";
import FoodHeader from "../../user-components/food-header/food-header";
import { getRestaurants } from "../../../../services/api/orders.api";
import { useState, useEffect } from "react";
import type { FoodListProps } from "../../../../services/types";
import { NavLink } from "react-router-dom";
import GetAddress from "../../address/get-address/get-address";

const Establishment = () => {
  const [restaurants, setRestaurants] = useState<FoodListProps[]>([]);

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        const res = await getRestaurants();
        setRestaurants(res.data.content || []);
      } catch (error) {
        console.log(error);
      }
    };

    loadRestaurants();
  }, []);
  return (
    <div className="container establishment-page">
      <FoodHeader />
      <div className="establishment-cont">
        <GetAddress />
        <h1>Establishments</h1>
        <ul>
          {restaurants.map((r) => (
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
    </div>
  );
};

export default Establishment;
