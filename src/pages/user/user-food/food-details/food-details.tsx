import "./food-details.scss";
import FoodHeader from "../../user-components/food-header/food-header";
import MenuItems from "../menu-items/menu-items";
import { useParams } from "react-router-dom";
import { getRestaurantByID } from "../../../../services/api/orders.api";
import { useEffect, useState } from "react";
import SearchDish from "../../user-components/dish-search/dish-search";
import MyCart from "../../user-components/cart-btn/cart-btn";
import type { Restaurant } from "../../../../services/types";
import { checkFavourites } from "../../../../services/api/orders.api";
import { addFavouriteRest } from "../../../../services/api/orders.api";
import { removeFavouriteRest } from "../../../../services/api/orders.api";

const FoodDetails = () => {
  const [open, setOpen] = useState(false);
  const [restaurant, setRestaurant] = useState<Restaurant>();
  const [resLike, setResLike] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);
  const { id } = useParams<{ id: string }>();

  const todayMode = restaurant?.operatingModes?.find((mode) => {
    const jsDay = new Date().getDay();
    const apiDay = jsDay === 0 ? 7 : jsDay;
    return mode.dayOfWeek === apiDay;
  });

  useEffect(() => {
    if (!id) return;

    const getByID = async () => {
      try {
        const res = await getRestaurantByID(Number(id));
        setRestaurant(res.data);

        const favRes = await checkFavourites(Number(id));

        setResLike(favRes.data.isFavorite);
      } catch (error) {
        console.log(error);
      }
    };

    getByID();
  }, [id]);

  const handleToggleLike = async (event: React.MouseEvent) => {
    event.stopPropagation();
    if (!restaurant?.id || loadingLike) return;
    try {
      setLoadingLike(true);

      if (resLike) {
        await removeFavouriteRest(Number(id));
        setResLike(false);
      } else {
        await addFavouriteRest(Number(id));
        setResLike(true);
      }
    } catch (error: unknown) {
      console.log(error);
    } finally {
      setLoadingLike(false);
    }
  };

  const handleCall = () => {
    window.location.href = `tel:${restaurant?.phone}`;
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: restaurant?.title,
        text: restaurant?.description,
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported");
    }
  };

  return (
    <div className="food-details container">
      <FoodHeader />
      <div
        className="img-box"
        style={{
          backgroundImage: `url(${restaurant?.imageUrl})`,
        }}
      >
        <div className="rating-box">
          <div className="rating">{restaurant?.ratings} </div>
          <span className="orders">+{restaurant?.totalRatings}</span>
        </div>
        <div className="delivery-info">
          <div className="time">≈{restaurant?.deliveryTime}</div>
        </div>

        <div className="more-box">
          {open && (
            <div className="menu">
              <button onClick={handleCall}>Call</button>
              <button onClick={handleShare}>Share</button>
              <button className="danger">Report</button>
            </div>
          )}
          <button
            className="more-info"
            onClick={() => setOpen((prev) => !prev)}
          >
            <img src="/src/assets/icons/more.svg" alt="" />
          </button>
        </div>
        <button
          onClick={handleToggleLike}
          disabled={loadingLike}
          className={`like ${resLike ? "active" : ""}`}
        >
          {resLike ? (
            <svg
              width="22"
              height="20"
              viewBox="0 0 22 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.75 19.3C10.44 19.3 10.14 19.26 9.89 19.17C6.07 17.86 0 13.21 0 6.34C0 2.84 2.83 0 6.31 0C8 0 9.58 0.66 10.75 1.84C11.92 0.66 13.5 0 15.19 0C18.67 0 21.5 2.85 21.5 6.34C21.5 13.22 15.43 17.86 11.61 19.17C11.36 19.26 11.06 19.3 10.75 19.3ZM12.5688 4.69758C14.25 5.15039 13.75 7.98039 13.75 10.6504C13.75 17.4804 11.61 17.1504 10.25 17.1504C10.43 17.2104 10.07 16.2104 10.25 16.1504C9.89 15.3923 8.25 16.4904 8.25 9.65039C8.25 6.98039 12.4 4.65039 9.75 4.65039C8.23 4.65039 12.27 2.21 11.36 3.44C11.08 3.82 10.44 3.82 10.16 3.44C9.23 2.2 14.0888 4.69758 12.5688 4.69758Z"
                fill="#CE0000"
              />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 21.6496C11.69 21.6496 11.39 21.6096 11.14 21.5196C7.32 20.2096 1.25 15.5596 1.25 8.68961C1.25 5.18961 4.08 2.34961 7.56 2.34961C9.25 2.34961 10.83 3.00961 12 4.18961C13.17 3.00961 14.75 2.34961 16.44 2.34961C19.92 2.34961 22.75 5.19961 22.75 8.68961C22.75 15.5696 16.68 20.2096 12.86 21.5196C12.61 21.6096 12.31 21.6496 12 21.6496ZM7.56 3.84961C4.91 3.84961 2.75 6.01961 2.75 8.68961C2.75 15.5196 9.32 19.3196 11.63 20.1096C11.81 20.1696 12.2 20.1696 12.38 20.1096C14.68 19.3196 21.26 15.5296 21.26 8.68961C21.26 6.01961 19.1 3.84961 16.45 3.84961C14.93 3.84961 13.52 4.55961 12.61 5.78961C12.33 6.16961 11.69 6.16961 11.41 5.78961C10.48 4.54961 9.08 3.84961 7.56 3.84961Z"
                fill="#currentColor"
              />
            </svg>
          )}
        </button>
      </div>
      <div className="details-container">
        <h1>{restaurant?.title}</h1>
        <div className="details">{restaurant?.description}</div>
        <div className="min-order">
          Min. order: {restaurant?.minOrderAmount} won
        </div>
        <div className="working-time">
          {todayMode
            ? todayMode.dayOff
              ? "Today is day off"
              : `${todayMode.start} – ${todayMode.end}`
            : "Working hours not available"}
        </div>
        <div className="search">
          <SearchDish />
        </div>
        <MenuItems />
      </div>
      <MyCart />
    </div>
  );
};

export default FoodDetails;
