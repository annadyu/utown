import "./order-by-id.scss";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { OrdersList } from "../types";
import { getOrderById } from "../../../services/api/restaurant-owner";
import BusinessHeader from "../components/business-header/business-header";

const OrderById = () => {
  const [order, setOrder] = useState<OrdersList | null>(null);
  const { id } = useParams<{ id: string }>();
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
    if (!id) return;

    const getByID = async () => {
      try {
        const res = await getOrderById(Number(id));
        setOrder(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getByID();
  }, [id]);

  return (
    <div className="container">
      <BusinessHeader />
      <div className="order-id">
        <div className="details">
          <div className="order-number">Order No. {order?.number} </div>
          <span className="time">{time}</span>
        </div>
        <div className="cooking-container">
          <div className="ready-time">21:50</div>
          <div className="cooking-time">
            Cooking <br />
            {order?.deliveryTime} min.
          </div>
          <div className="courier">Courier collects order.</div>
        </div>
        <h2>Accept the order</h2>
        <h1>Items</h1>
        <ul>
          <li>
            <div className="order">
              <p>Double Cheeseburger with Ham Combo / x3</p>
              <span>Regular, Coke, Fries Choose a sauce: Barbecue Sauce</span>
            </div>
            <div className="amount">3</div>
            <div className="proce">18,000</div>
          </li>
          <li>
            <div className="order">
              <p>Double Cheeseburger with Ham Combo / x3</p>
              <span>Regular, Coke, Fries Choose a sauce: Barbecue Sauce</span>
            </div>
            <div className="amount">3</div>
            <div className="proce">18,000</div>
          </li>
          <li>
            <div className="order">
              <p>Double Cheeseburger with Ham Combo / x3</p>
              <span>Regular, Coke, Fries Choose a sauce: Barbecue Sauce</span>
            </div>
            <div className="amount">3</div>
            <div className="proce">18,000</div>
          </li>
        </ul>
        <div className="total">
          <h4>Total</h4>
          <div className="amount">3</div>
          <div className="price">18,000</div>
        </div>
        <div className="paymnet">
          <span>Payment by {order?.payment}</span>
          <div className="payment-price">{order?.orderPrice} </div>
        </div>
        <div className="client">
          <div className="client-details">
            <h1>Client</h1>
            <span>{order?.fullAddress}</span>
          </div>
          <button>
            <img src="/src/assets/icons/phone.svg" alt="" />
          </button>
          <button className="address">
            <img src="/src/assets/icons/Map-icon.svg" alt="" />
          </button>
        </div>
        <button className="decline">Decline</button>
      </div>
      <footer className="order-id-footer">
        <button>Accept the order</button>
      </footer>
    </div>
  );
};

export default OrderById;
