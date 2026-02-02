import { useEffect, useState } from "react";
import type { FoodListProps } from "../../../../services/types";
import { getRestaurants } from "../../../../services/api/orders.api";
import FoodPage from "../../user-food/food-page/food-page";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "./establishment-list.scss";

type Props = {
  favRestaurants?: FoodListProps[];
};

const EstablishmnetList = ({ favRestaurants }: Props) => {
  const [restaurants, setRestaurants] = useState<FoodListProps[]>([]);

  useEffect(() => {
    if (favRestaurants) {
      setRestaurants(favRestaurants);
      return;
    }
    const loadRestaurants = async () => {
      try {
        const res = await getRestaurants();

        setRestaurants(res.data.content || []);
      } catch (e) {
        console.error(e);
      }
    };

    loadRestaurants();
  }, [favRestaurants]);
  return (
    <div>
      <Swiper
        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination]}
        className="mySwiper establishment-list"
      >
        {restaurants.map((r) => (
          <SwiperSlide className="establishment" key={r.id}>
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
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default EstablishmnetList;
