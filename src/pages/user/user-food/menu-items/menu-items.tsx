import "./menu-items.scss";
import { categoriesByID } from "../../../../services/api/orders.api";
import { dishesByResAndId } from "../../../../services/api/orders.api";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import type { Dishes } from "../../../../services/types";
import type { Categories } from "../../../../services/types";
import type { CategoryWithDishes } from "../../../../services/types";
import MenuItemOrder from "../menu-items-order/menu-items-order";
import FoodCategories from "../../user-components/food-categories/food-categories";

const MenuItems = () => {
  const [selectedDish, setSelectedDish] = useState<Dishes | null>(null);
  const [foodTotal, setFoodTotal] = useState<number>(0);
  const [categories, setCategories] = useState<CategoryWithDishes[]>([]);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) return;

    const getCategoriesByID = async () => {
      try {
        const res = await categoriesByID(Number(id));
        const categoriesData = res.data.content || [];

        const categoriesWithDishes = await Promise.all(
          categoriesData.map(async (c: Categories) => {
            const dishesWithID = await dishesByResAndId(Number(id), c.id);

            return {
              ...c,
              dishes: dishesWithID.data || [],
            };
          }),
        );

        setCategories(categoriesWithDishes);
        const totalFood = categoriesWithDishes.reduce(
          (sum, c) => sum + c.dishes.length,
          0,
        );
        setFoodTotal(totalFood);
      } catch (error) {
        console.log(error);
      }
    };

    getCategoriesByID();
  }, [id]);

  return (
    <div className="menu-items container">
      <FoodCategories foodcategories={categories} foodTotal={foodTotal} />
      <ul>
        {categories.map((c) => (
          <li className="category-item" key={c.id}>
            <h2>{c.name}</h2>
            <ul className="dishes-list">
              {c.dishes.map((dish) => (
                <li
                  className="dishes-item"
                  key={dish.id}
                  onClick={() => setSelectedDish(dish)}
                >
                  <div className="item-box">
                    <div>
                      <h5>{dish.title}</h5>
                      <div className="menu-description">
                        {dish.description || "Описание пока нет"}
                      </div>
                      <div className="menu-price">{dish.price} won</div>
                    </div>
                    {dish.imageUrl ? (
                      <img src={dish.imageUrl} alt={dish.title} />
                    ) : (
                      <div className="no-image">
                        <p>No image</p>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {selectedDish && (
        <>
          <div
            className="modal-overlay"
            onClick={() => setSelectedDish(null)}
          />
          <MenuItemOrder
            dish={selectedDish}
            onClose={() => setSelectedDish(null)}
          />
        </>
      )}
    </div>
  );
};

export default MenuItems;
