import type { FoodListProps } from "../../../../services/types";
import { Truncate } from "@re-dev/react-truncate";
import "./food-page.scss";

const FoodPage = ({
  title,
  imageUrl,
  description,
  deliveryTime,
  minOrderAmount,
}: FoodListProps) => {
  return (
    <div className="establishment-container">
      {imageUrl ? (
        <img src={imageUrl} alt={title} />
      ) : (
        <div className="no-img">
          <p>No image</p>
        </div>
      )}

      <h5>{title}</h5>
      <Truncate lines={1} className="delivery-details">
        <div>{description}</div>
      </Truncate>
      <span className="dashes"></span>
      <div className="delivery-footer">
        <div className="price">{minOrderAmount} won</div>
        <span> · </span>
        <div className="time">{deliveryTime}</div>
      </div>
    </div>
  );
};

export default FoodPage;
