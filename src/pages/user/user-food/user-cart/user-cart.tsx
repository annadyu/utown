import "./user-cart.scss";
import { useEffect } from "react";
import PaymentButton from "../../user-components/go-to-payment-btn/go-to-payment-btn";
import FoodHeader from "../../user-components/food-header/food-header";
import { cart } from "../../../../services/api/cart";
// import type { Cart } from "../../../../services/types";
import { useCartStore } from "../../../../services/zustand-order";
import { updatequantity } from "../../../../services/api/cart";
import { deliteItem } from "../../../../services/api/cart";

const UserCart = () => {
  const { items, removeItem, changeCount } = useCartStore();

  const onIncrement = async (dishId: number, currentCount: number) => {
    try {
      const nextCount = currentCount + 1;
      await updatequantity(dishId, nextCount);
      changeCount(dishId, 1);
    } catch (error) {
      console.log(error);
    }
  };

  const onDecrement = async (dishId: number, currentCount: number) => {
    try {
      if (currentCount === 1) {
        await deliteItem(dishId);
        removeItem(dishId);
        return;
      }
      const nextCount = currentCount - 1;
      await updatequantity(dishId, nextCount);
      changeCount(dishId, -1);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const userCart = async () => {
      await cart();
      // setMyCart(response.data);
    };
    userCart();
  }, []);

  return (
    <div className="cart container">
      <FoodHeader />
      <div className="cart-container">
        <h1>Your order</h1>
        <div className="categories">
          <div className="items">Items</div>
          <div className="edit">Edit</div>
        </div>
        <ul>
          {items.map((i) => (
            <li key={i.dishId}>
              <div className="item-box">
                <div>
                  <h5>{i?.title}</h5>
                  <div className="description">{i?.description}</div>
                  <div className="price">{i?.price}</div>
                </div>
                <div
                  className="img-box"
                  style={{
                    backgroundImage: `url("${i?.imageUrl}")`,
                  }}
                >
                  <div className="amount-btn">
                    <button
                      onClick={() => onDecrement(i.dishId, i.count)}
                      className="decrement"
                    >
                      −
                    </button>
                    <button className="count">{i.count}</button>
                    <button
                      onClick={() => onIncrement(i.dishId, i.count)}
                      className="increment"
                    >
                      +
                    </button>
                  </div>
                  {/* <button
                    className="delite-btn"
                    onClick={() => onDelete(i.dishId)}
                  >
                    <img src="/src/assets/icons/Delete.svg" alt="" />
                  </button> */}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <PaymentButton />
    </div>
  );
};

export default UserCart;
