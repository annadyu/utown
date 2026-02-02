import "./payment.scss";
import FoodHeader from "../../user-components/food-header/food-header";
import { LoginUser } from "../../../../services/zustand";
import { useCartStore } from "../../../../services/zustand-order";
import { getAddress } from "../../../../services/api/address";
import { orderPay } from "../../../../services/api/cart";
import { createOrder } from "../../../../services/api/cart";
import type { NewOrder } from "../../../../services/types";
import type { Address } from "../../../../services/types";
import { cart } from "../../../../services/api/cart";
import { useNavigate } from "react-router-dom";
import type { Cart } from "../../../../services/types";
import { useState, useEffect } from "react";

// type PaymentResponse = {
//   status: "COMPLETED" | "FAILED";
//   orderId: number;
// };

const Payment = () => {
  const { user } = LoginUser();
  const { items } = useCartStore();
  const [addressInfo, setAddressInfo] = useState<Address | null>(null);
  const [onShow, setOnShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState("");
  const [myCart, setMyCart] = useState<Cart | null>(null);

  const navigate = useNavigate();
  const addressId = user?.user.defaultAddress;
  const restaurantID = items.length > 0 ? items[0].restaurantId : null;

  useEffect(() => {
    const userCart = async () => {
      const response = await cart();
      setMyCart(response.data);
    };
    userCart();
  }, []);

  useEffect(() => {
    if (!addressId) return;
    const address = async () => {
      const addressRes = await getAddress(Number(addressId));
      setAddressInfo(addressRes.data);
    };
    address();
  }, [addressId]);

  //  const response = await createOrder(id, idempotencyKey)

  if (!addressInfo || !user || !myCart || !restaurantID) {
    return (
      <div className="container payment-loading">
        <img
          className="loading-img"
          src="/src/assets/images/Ellipse 155.svg"
          alt=""
        />
        <p>Sending order...</p>
      </div>
    );
  }

  const newOrder: NewOrder = {
    fullAddress: addressInfo.fullAddress,
    area: addressInfo.area,
    city: addressInfo.city,
    street: addressInfo.street,
    details: addressInfo.details,
    clientPhone: user?.user.username,
    deliveryTime: "10",
    cookingTime: 20,
    orderPrice: myCart.sumOrder,
    deliveryPrice: myCart.deliveryPrice,
    totalSum: myCart.totalSum,
    payment: "CART",
    noteForCourier: note,
    restaurantId: restaurantID,
    latitude: addressInfo.latitude,
    longitude: addressInfo.longitude,
    postcode: addressInfo.postcode,
    state: addressInfo.state,
    typeAddress: addressInfo.typeAddress,
    intercomCode: addressInfo.intercomCode,
  };

  const onCart = async () => {
    try {
      const idempotencyKey = crypto.randomUUID();
      const response = await createOrder(newOrder);

      let orderId: number = response.data.id;

      if (response.status === 201 || response.status === 200) {
        orderId = response.data.id;

        const payResponse = await orderPay(orderId, idempotencyKey);

        if (payResponse.data.status !== "COMPLETED") {
          alert("Payment failed. Please try again.");
          return;
        }
      } else {
        alert("Something went wrong! Please try again");
        return;
      }

      navigate("/user/order", {
        state: { orderId },
      });
    } catch (error) {
      console.log(error);
      alert("Payment error. Please try again later.");
    }
  };

  const notes = [
    "Please leave it in front of the door and ring the bell",
    "Please leave it at the door and knock",
    "If you leave it in front of the door, I'll pick it up (no bell, no knock)",
    "Give me a call and I'll come pick you up",
  ];

  const paymnets = ["Kakao pay", "Credit/Check cart", "Tosspay"];

  const onNote = (text: string) => {
    setNote(text);
    setOnShow(false);
  };

  const onPayment = (text: string) => {
    setPayment(text);
    setOpen(false);
  };
  return (
    <div className="container payment">
      <FoodHeader />
      <div className="payment-container">
        <h1>Order Payment</h1>
        <h4>Pizzalio</h4>
        <div className="delivery details">Delivery in 45-55 minutes.</div>
        <div className="address details">
          <p>Home, 569 Byeongyeong-ro, Seobuk-gu</p>
          <span>Delivery Location</span>
        </div>
        <div className="note-container">
          <div
            className="note details"
            onClick={() => setOnShow((prev) => !prev)}
          >
            <p>Note for the courier</p>
            {note && <span className="selected-note">Note: {note}</span>}
          </div>
          {onShow && (
            <div className="note-menu">
              {notes.map((text) => (
                <button key={text} onClick={() => onNote(text)}>
                  {text}
                </button>
              ))}
            </div>
          )}
        </div>
        <h4>Payment</h4>
        <div className="bank-container">
          <div
            className="bank details"
            onClick={() => setOpen((prev) => !prev)}
          >
            <p className="bank-name">Payment method</p>
            {payment && <span className="selected-note">{payment}</span>}
          </div>
          {open && (
            <div className="note-menu">
              {paymnets.map((text) => (
                <button key={text} onClick={() => onPayment(text)}>
                  {text}
                </button>
              ))}
            </div>
          )}
        </div>
        <h4>Total (won)</h4>
        <ul>
          <li>
            <h5>Order Amount</h5>
            <div className="price">{myCart?.sumOrder}</div>
          </li>
          <li>
            <h5>Delivery</h5>
            <div className="price">14,000</div>
          </li>
          <li>
            <h5>Total</h5>
            <div className="price">{myCart?.totalSum}</div>
          </li>
        </ul>
      </div>
      <div className="pay-btn">
        <div className="sum">{myCart?.totalSum} won</div>
        <button onClick={onCart}>
          <p>Pay</p>
        </button>
      </div>
    </div>
  );
};

export default Payment;
