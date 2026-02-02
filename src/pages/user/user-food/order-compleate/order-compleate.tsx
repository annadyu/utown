import "./order-compleate.scss";
import FoodHeader from "../../user-components/food-header/food-header";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { orderById } from "../../../../services/api/cart";
import type { Order } from "../../../../services/types";

const OrderCompleate = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const orderId = state?.orderId;
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
      if (!orderId) return;
      
    const getOrder = async () => {
      const response = await orderById(orderId);
      setOrder(response.data);
    };
    getOrder();
  }, [orderId]);

  const onHide = () => {
    navigate("/user/main");
  };
  return (
    <div className=" order-compleate">
      {!orderId ? (
        <div className="container no-order-container">
          <p className="no-order">No order yet!</p>
        </div>
      ) : (
        <div>
          <FoodHeader />
          <div className="order-container">
            <div className="animation">
              <img src="/src/assets/images/cooker.svg" alt="" />
            </div>
            <div className="order-details">
              <div className="order-time">{order?.cookingTime}</div>
              <span>minutes until delivery</span>
              <h4>{order?.restaurantName}</h4>
              <p className="confirmed">{order?.status}</p>
              <span>
                The restaurant has confirmed your order! <br />
                It will be delivered at {order?.deliveryTime}
              </span>
              <span className="support">Contact Support</span>
              <div className="hide-box">
                <button className="hide" onClick={onHide}>
                  Hide Order Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCompleate;
