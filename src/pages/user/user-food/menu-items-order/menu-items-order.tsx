import "./menu-items-order.scss";
import { useState } from "react";
import { cartAdd, cartClear, cart } from "../../../../services/api/cart";
import type { Dishes } from "../../../../services/types";
import { useCartStore } from "../../../../services/zustand-order";

type Props = {
  dish: Dishes;
  onClose: () => void;
};

const MenuItemOrder = ({ dish, onClose }: Props) => {
  const [count, setCount] = useState(1);
  const { addItem, clearCart, items } = useCartStore();

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => (prevCount > 1 ? prevCount - 1 : 1));
  };

const onAdd = async () => {
  try {
    const chackCart = await cart();
    const checkItems = chackCart.data.totalDish;

    if (checkItems > 0) {
      if (items.length === 0) {
        const confirmClear = window.confirm(
          "Your cart contains items from another restaurant. Clear the cart and add this item?",
        );

        if (!confirmClear) return;

        await cartClear();
        clearCart();
      } else {
        const currentRestaurantId = items[0].restaurantId;

        if (currentRestaurantId !== dish.restaurantId) {
          const confirmClear = window.confirm(
            "Your cart contains items from another restaurant. Clear the cart and add this item?",
          );

          if (!confirmClear) return;

          await cartClear();
          clearCart();
        }
      }
    }

    await cartAdd(dish.id, count);

    addItem({
      dishId: dish.id,
      title: dish.title,
      price: dish.price,
      imageUrl: dish.imageUrl,
      description: dish.description,
      count,
      restaurantId: dish.restaurantId,
    });

    onClose();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className=" order-details">
      <div
        className="img-box"
        style={{
          backgroundImage: `url(${dish?.imageUrl})`,
        }}
      >
        <button onClick={onClose}>
          <img src="/src/assets/icons/close-button.svg" alt="" />
        </button>
      </div>
      <div className="info">
        <h1>{dish?.title}</h1>
        <div className="price">{dish?.price} won</div>
        <div className="description">{dish?.description}</div>
      </div>
      <div className="btns-box">
        <div className="amount-btn">
          <button onClick={decrement} className="decrement">
            −
          </button>
          <button>{count}</button>
          <button onClick={increment} className="increment">
            +
          </button>
        </div>
        <button onClick={onAdd} className="add-btn">
          Add to order
        </button>
      </div>
    </div>
  );
};

export default MenuItemOrder;
