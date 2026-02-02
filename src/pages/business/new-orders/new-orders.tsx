import "./new-orders.scss";
import { useState, useEffect } from "react";
import type { OrdersList } from "../types";
import { allOrders } from "../../../services/api/restaurant-owner";
import { NavLink } from "react-router-dom";

type Props = {
  id: number;
  completedOrders?: OrdersList[];
};

const NewOrders = ({ id, completedOrders }: Props) => {
  //   const [accept, setAccept] = useState(false);
  const [acceptId, setAcceptId] = useState<number | null>(null);
  const [orders, setOrdeers] = useState<OrdersList[]>([]);
  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  );

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    if (completedOrders) {
      setOrdeers(completedOrders);
      return;
    }

    const getActiveOrders = async () => {
      if (!id) return;
      try {
        const response = await allOrders(id);
        setOrdeers(response.data.content);
        console.log(response.data.content);
      } catch (error) {
        console.log(error);
      }
    };
    getActiveOrders();
  }, [id, completedOrders]);

  return (
    <ul className="order-list">
      {orders.map((order) => (
        <li className="order" key={order.id}>
          <NavLink to={`/business/order-table/${order.id}`}>
            <div className="details">
              <div className="order-number">Order No. {order?.number} </div>
              <div className="time">{time}</div>
            </div>
            <ul className="order-info">
              <li className="menu-item">
                <h3 className="item-name">Classic Burger Combo / x1</h3>
                <p>Regular, Coca-Cola, Fries</p>
              </li>
            </ul>
            <div className="order-footer">
              <div className="price">{order?.orderPrice}</div>
              <button
                className="accept-check"
                onClick={() => setAcceptId(order.id)}
              >
                Accept
              </button>
              <button className="more-details">More Details</button>
              {acceptId === order.id && (
                <div className="accept-box">
                  <div className="accept">
                    <p>
                      Accept the order <br /> for processing?
                    </p>
                    <button
                      className="cancel"
                      onClick={() => setAcceptId(null)}
                    >
                      Cancel
                    </button>
                    <button className="accept-btn">Accept</button>
                  </div>
                </div>
              )}
            </div>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NewOrders;
