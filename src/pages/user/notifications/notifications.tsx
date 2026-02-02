import "./notifications.scss";
import { backButton } from "../user-components/back-button";
import UserFooter from "../user-components/user-footer/user-footer";
import type { Notification } from "../../../services/types";
import { notificationsStore } from "../../../services/zustand-notifications";

const Notifications = () => {
  const goBack = backButton();
  const { notifications } = notificationsStore();

  return (
    <div className="container notifications">
      <header>
        <button onClick={goBack}>
          <img src="/src/assets/icons/arrow-left.svg" alt="" />
        </button>
        <div className="food-logo">
          <img src="/src/assets/icons/logo-color.svg" alt="" />
        </div>
      </header>
      {notifications.map((n: Notification) => (
        <div className="notifications-container" key={n.id}>
          <div className="date">{n.date}</div>
          <div className="notification-box">
            <div className="message">{n.text}</div>
            <div className="time">{n.time}</div>
          </div>
        </div>
      ))}
      <UserFooter />
    </div>
  );
};

export default Notifications;
