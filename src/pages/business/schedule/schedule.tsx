import "./schedule.scss";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import BusinessHeader from "../components/business-header/business-header";
import { WorkingHoursCreate } from "../../../services/api/restaurant-owner";
import { getWorkingHours } from "../../../services/api/restaurant-owner";
import { UpdateWorkingHours } from "../../../services/api/restaurant-owner";
import type { WorkingHours } from "../types";

const Schedule = () => {
  const [day, setDay] = useState<number | null>(null);
  const location = useLocation();
  const { id } = location.state;
  const [editHours, setEditHours] = useState<WorkingHours[]>([]);
  const [workingHours, setWorkingHours] = useState({
    dayOfWeek: 1,
    start: "09:00",
    end: "18:00",
    dayOff: false,
  });

  const days = [
    { id: 1, label: "Monday" },
    { id: 2, label: "Tuesday" },
    { id: 3, label: "Wednesday" },
    { id: 4, label: "Thursday" },
    { id: 5, label: "Friday" },
    { id: 6, label: "Saturday" },
    { id: 7, label: "Sunday" },
  ];

  useEffect(() => {
    if (!id) return;

    const displayHours = async () => {
      try {
        const res = await getWorkingHours(id);
        setEditHours(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    displayHours();
  }, [id]);

  const onEdit = async () => {
    if (!id || !day) return;
    try {
      const foundDay = editHours.find((h) => h.id === day);

      if (foundDay) {
        await UpdateWorkingHours(id, foundDay.id, workingHours);
      } else {
        await WorkingHoursCreate(id, workingHours);
      }
      alert("Saved!");
      setDay(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <BusinessHeader />
      <div className="schedule">
        <h1>
          Opening hours of <br /> the establishment
        </h1>
        <ul>
          {days.map((d) => (
            <li key={d.id}>
              {d.label}
              <button
                onClick={() => {
                  setDay(d.id);
                  setWorkingHours((prev) => ({
                    ...prev,
                    dayOfWeek: d.id,
                  }));
                }}
              >
                edit
              </button>
            </li>
          ))}
        </ul>
        {day && (
          <div className="edit-form">
            <h1>{days.find((d) => d.id === day)?.label}</h1>
            <div className="start">
              <label htmlFor="edit-time">Start time</label>
              <input
                className="edit-time"
                type="time"
                value={workingHours.start}
                onChange={(e) =>
                  setWorkingHours((prev) => ({
                    ...prev,
                    start: e.target.value,
                  }))
                }
              />
            </div>
            <div className="end">
              <label htmlFor="edit-time">End time</label>
              <input
                className="edit-time"
                type="time"
                value={workingHours.end}
                onChange={(e) =>
                  setWorkingHours((prev) => ({
                    ...prev,
                    end: e.target.value,
                  }))
                }
              />
            </div>
            <div className="day-off">
              <p>Mark as a day off</p>
              <div className="hk-toggle hk-tg-5">
                <input
                  type="checkbox"
                  id="tg5"
                  checked={workingHours.dayOff}
                  onChange={(e) =>
                    setWorkingHours((prev) => ({
                      ...prev,
                      dayOff: e.target.checked,
                    }))
                  }
                />
                <label htmlFor="tg5"></label>
              </div>
            </div>
            <button className="save-btn" onClick={onEdit}>
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;
