import "./order-table.scss";
import BusinessHeader from "../components/business-header/business-header";
import NewOrders from "../new-orders/new-orders";
import { refreshButton } from "../components/business-header/refresh-btn";
import { comletedOrders } from "../../../services/api/restaurant-owner";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { OrdersList } from "../types";

const OrderTable = () => {
  const [completedOrders, setCompletedOrdeers] = useState<OrdersList[]>([]);
  const [tab, setTab] = useState<"new" | "completed">("new");
  const location = useLocation();
  const id = location.state?.id;

  useEffect(() => {
    const getCompletedOrders = async () => {
      if (!id) return;
      try {
        const response = await comletedOrders(id);
        setCompletedOrdeers(response.data.content);
      } catch (error) {
        console.log(error);
      }
    };
    getCompletedOrders();
  }, [id]);

  return (
    <div className="container">
      <BusinessHeader />
      <div className="order-table">
        <div className="header">
          <h1>Order Table</h1>
          <img
            onClick={refreshButton}
            src="/src/assets/icons/Refresh.svg"
            alt=""
          />
        </div>
        <div className="orders-btn-box">
          <button className="new-btn" onClick={() => setTab("new")}>
            New / In Progress
          </button>
          <button className="completed-btn" onClick={() => setTab("completed")}>
            Completed
          </button>
        </div>
        {tab === "new" && <NewOrders id={id} />}
        {tab === "completed" && (
          <NewOrders id={id} completedOrders={completedOrders} />
        )}
      </div>
    </div>
  );
};

export default OrderTable;
