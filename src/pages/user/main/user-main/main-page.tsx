import UserHeader from "../../user-components/user-header/user-header";
import UserFooter from "../../user-components/user-footer/user-footer";
import EstablishmnetList from "../../user-components/establishment-list/establishment-list";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { LoginUser } from "../../../../services/zustand";
import "./main.page.scss";

const MainPage = () => {
  const { user } = LoginUser();
  return (
    <div className="container main-page">
      <UserHeader />
      <div className=" user-main--container">
        <header>
          <h2 className="user-title user-greeting">
            Hello, {user?.user.fullName}!
          </h2>
          <div className="main-header">
            <div className="user-weather">
              <div className="weather-city">City name</div>
              <div className="weather-temp">+12°</div>
              <div className="user-details">
                <div className="details-desc">Sunny</div>
                <div className="details-weather">+10° +17°</div>
              </div>
            </div>
            <div className="user-orders">
              <NavLink to="/user/order" className="user-orders-btn">
                Your active orders
              </NavLink>
            </div>
          </div>
        </header>
        <main>
          <nav>
            <div className="food-delivery">
              <NavLink to="/user/restaurants" className="food-delivery-btn">
                Food delivery
              </NavLink>
            </div>
            <div className="user-connection">
              <button className="connection-btn">Mobile connection</button>
            </div>
            <div className="user-services">
              <button className="services-btn">Services</button>
            </div>
            <div className="user-jobs">
              <button className="user-jobs-btn">Jobs</button>
            </div>
          </nav>
          <Swiper
            pagination={{
              dynamicBullets: true,
            }}
            modules={[Pagination]}
            className="mySwiper promotion-list"
          >
            <SwiperSlide className="promotion">тут что-то</SwiperSlide>
            <SwiperSlide className="promotion">тут что-то</SwiperSlide>
            <SwiperSlide className="promotion">тут что-то</SwiperSlide>
          </Swiper>
          <div className="delivery-header">
            <h1>Food delivery</h1>
            <NavLink to="/user/establishment" className="more-btn">
              More
            </NavLink>
          </div>
          <EstablishmnetList />
        </main>
      </div>
      <UserFooter />
    </div>
  );
};

export default MainPage;
