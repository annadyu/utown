import "./dishes-by-category.scss";
import { dishesByID } from "../../../../services/api/orders.api";
import { useState, useEffect } from "react";
import { useParams, NavLink } from "react-router-dom";
import type { Dishes } from "../../../../services/types";
import FoodHeader from "../../user-components/food-header/food-header";
import GetAddress from "../../address/get-address/get-address";

const DishesByCategory = () => {
  const [dishes, setDishes] = useState<Dishes[]>([]);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const getFood = async () => {
      try {
        const res = await dishesByID(Number(id));
        setDishes(res.data.content || []);
      } catch (error) {
        console.log(error);
      }
    };
    getFood();
  }, [id]);

  return (
    <div className="container category">
      <FoodHeader />
      <div className="dishes-category">
        <GetAddress />
        <h1 className="user-title">Category</h1>
        <ul>
          {dishes.map((d) => (
            <li key={d.id}>
              <NavLink to={`/user/restaurant/${d.id}`}>
                <div className="details-box">
                  <div className="details">
                    <div>
                      <h3>{d.title}</h3>
                      <p>{d.description}</p>
                    </div>
                    <div className="price">{d.price} won</div>
                  </div>
                  <img src={d.imageUrl} alt={d.title} />
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DishesByCategory;
