import "./food-categories.scss";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { categories } from "../../../../services/api/orders.api";
import type { Categories } from "../../../../services/types";
import { NavLink } from "react-router-dom";

type Props = {
  foodcategories?: Categories[];
  foodTotal?: number;
};

const FoodCategories = ({ foodcategories, foodTotal }: Props) => {
  const [categorie, setCategories] = useState<Categories[]>([]);
  const [totalElements, setTotalElements] = useState<number>(0);

  useEffect(() => {
    if (foodcategories) {
      setCategories(foodcategories);
      setTotalElements(foodTotal ?? 0);
      return;
    }

    const getCategories = async () => {
      try {
        const res = await categories();
        setCategories(res.data.content || []);
        setTotalElements(res.data.totalElements ?? 0);
      } catch (e) {
        console.error(e);
      }
    };
    getCategories();
  }, [foodcategories, foodTotal]);

  return (
    <Swiper
      pagination={{
        dynamicBullets: true,
      }}
      modules={[Pagination]}
      className="mySwiper food-categories"
    >
      <div>
        <h2 className="categories-title"> Categories </h2>
        <ul className="categories-list">
          {categorie.map((c) => (
            <SwiperSlide className="categories" key={c.id}>
              <NavLink to={`/user/category/${c.id}`}>
                <div className="categories-container">
                  {c?.imageUrl ? (
                    <img src={c?.imageUrl} alt="" />
                  ) : (
                    <div className="no-image-container">
                      <p>No image</p>
                    </div>
                  )}
                  <h5 className="categories-name">{c?.name}</h5>
                  <p>{totalElements} establishments</p>
                </div>
              </NavLink>
            </SwiperSlide>
          ))}
        </ul>
      </div>
    </Swiper>
  );
};

export default FoodCategories;
