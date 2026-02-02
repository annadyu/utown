import FoodHeader from "../user-components/food-header/food-header";

const FastDelivery = () => {
  return (
    <div className="fast-delivery">
      <FoodHeader />
      <p className="address">
        ТУТ АДРЕС Home, street Seobuk-gu Byeonhyeong-ro 569
      </p>
      <h1>The fastest delivery</h1>
      <ul>
        <li>
          <div>
            <div>
              <h3>Local Cuisine</h3>
              <p>Turkish cuisine with soul</p>
            </div>
            <div>45-55 min</div>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default FastDelivery;
