import "./go-to-payment-btn.scss";
import { useCartStore } from "../../../../services/zustand-order";
import { useNavigate } from "react-router-dom";

const PaymentButton = () => {
  const navigate = useNavigate();
    const { summary } = useCartStore();

  const onCart = () => {
    navigate("/user/payment");
  };
  return (
    <div className="to-payment-btn">
      <button onClick={onCart}>
        <div className="dishes">{summary.totalDish}</div>
        <p>Proceed to payment</p>
        <div className="sum">{summary.totalSum}</div>
      </button>
    </div>
  );
};

export default PaymentButton;
