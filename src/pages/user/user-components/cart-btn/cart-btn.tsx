import "./cart-btn.scss";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../../../../services/zustand-order";

const MyCart = () => {
  const navigate = useNavigate();
  const { summary } = useCartStore();

  const isCartActive = summary.totalDish > 0;

  const onCart = () => {
    navigate("/user/cart");
  };

  return (
    <div className={`my-cart ${isCartActive ? "empty" : ""}`}>
      <button onClick={onCart}>
        <div className="dishes">{summary.totalDish}</div>
        <p>View order</p>
        <div className="sum">{summary.totalSum}</div>
      </button>
    </div>
  );
};

export default MyCart;
