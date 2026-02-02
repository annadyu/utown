import "./main-page.scss";
// import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { restaurantOwner } from "../../../services/api/restaurant-owner";
import { getWorkingHours } from "../../../services/api/restaurant-owner";
import { toggleStatus } from "../../../services/api/restaurant-owner";
import { LoginUser } from "../../../services/zustand";
import type { RestaurantOwner } from "../types";
import type { WorkingHours } from "../types";

const BusinessMain = () => {
  const [open, setOpen] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantOwner | null>(null);
  const [workingHours, setWorkingHours] = useState<WorkingHours[]>([]);
  const { user } = LoginUser();
  const userId = user?.user.id;
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) return;

    const getRestaurant = async () => {
      try {
        const response = await restaurantOwner(Number(userId));
        if (response.data && response.data.length > 0) {
          setRestaurant(response.data[0]);
        } else {
          setRestaurant(null);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getRestaurant();
  }, [userId]);

  useEffect(() => {
    if (!restaurant?.id) return;

    const displayHours = async () => {
      try {
        const res = await getWorkingHours(restaurant?.id);
        setWorkingHours(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    displayHours();
  }, [restaurant?.id]);

  const dayNames: Record<number, string> = {
    1: "Mon",
    2: "Tue",
    3: "Wed",
    4: "Thu",
    5: "Fri",
    6: "Sat",
    7: "Sun",
  };

  const onToggle = async () => {
    const restaurantId = restaurant?.id;
    try {
      const res = await toggleStatus(Number(restaurantId));
      console.log("restaurantId:", restaurantId);
      console.log(res.data);
      setToggle((prev) => !prev);
    } catch (error) {
      console.log(error);
    }
  };

  const onNavigate = () => {
    navigate("/business/schedule", {
      state: {
        id: restaurant?.id,
      },
    });
  };
  const ordersTable = () => {
    navigate("/business/order-table", {
      state: {
        id: restaurant?.id,
      },
    });
  };

  return (
    <div className="container business-main">
      <header>
        <img
          className="menu"
          onClick={() => setOpen((prev) => !prev)}
          src="/src/assets/icons/menu.svg"
          alt=""
        />
        <img src="/src/assets/icons/Header-Text.svg" alt="header" />
      </header>
      <main>
        {open ? (
          <div className="menu-container">
            <div className="content">
              <div className="header">
                <img src="/src/assets/icons/Header-Text.svg" alt="header" />
              </div>
              <ul>
                <li onClick={ordersTable}>
                  Order table
                  <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                </li>
                <li>
                  Notifications
                  <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                </li>
                <li>
                  Statistics
                  <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                </li>
                <li>
                  Menu
                  <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                </li>
                <li>
                  Establishment
                  <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                </li>
                <NavLink to="/business/schedule">
                  <li onClick={onNavigate}>
                    Working hours
                    <img src="/src/assets/icons/arrow-right-black.svg" alt="" />
                  </li>
                </NavLink>
              </ul>
            </div>
            <img
              className="cancel"
              onClick={() => setOpen(false)}
              src="/src/assets/icons/x.svg"
              alt=""
            />
          </div>
        ) : (
          <div>
            <h1>
              {restaurant?.title}
            </h1>
            <div className="toggle-box">
              <div className="box">
                <h4>Suspend operations</h4>
                <p>Temporarily suspend the establishment's operations</p>
              </div>
              <div className="hk-toggle hk-tg-5">
                <input
                  type="checkbox"
                  id="tg5"
                  checked={toggle}
                  onChange={onToggle}
                />
                <label htmlFor="tg5"></label>
              </div>
            </div>
            <h2>Navigation</h2>
            <div className="navigation">
              <button  onClick={ordersTable}>Order table</button>
              <button>Statistics</button>
              <button>Menu</button>
              <button>Establishment</button>
            </div>
            <h3>Working hours</h3>
            <ul className="list">
              {workingHours.map((d) => (
                <li className="item" key={d.id}>
                  {dayNames[d.dayOfWeek]}
                  <div className="time">
                    {d.dayOff ? (
                      <p>Dayoff</p>
                    ) : (
                      <div>
                        {d.start} -{d.end}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <button onClick={onNavigate} className="nav-button">
              Specify the establishment's working hours
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default BusinessMain;
