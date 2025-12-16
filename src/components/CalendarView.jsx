import { useEffect, useState } from "react";
import "../styles/calendar.css";

export default function CalendarView({ onSelectDate, dailyData }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // 🔁 auto-update at midnight
  useEffect(() => {
    const now = new Date();
    const msTillMidnight =
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0
      ) - now;

    const timer = setTimeout(() => {
      setCurrentDate(new Date());
    }, msTillMidnight);

    return () => clearTimeout(timer);
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const today = new Date();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // ✔️ tick logic
  const hasTick = (dateKey) => {
    const dayData = dailyData[dateKey];
    if (!dayData) return false;
    return Object.values(dayData).some(v => v === true);
  };

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const prevMonth = () =>
    setCurrentDate(new Date(year, month - 1, 1));

  const nextMonth = () =>
    setCurrentDate(new Date(year, month + 1, 1));

  return (
    <div className="calendar">
      {/* Header */}
      <div className="calendar-header">
        <button onClick={prevMonth}>‹</button>
        <h3>{monthName} {year}</h3>
        <button onClick={nextMonth}>›</button>
      </div>

      {/* Week days */}
      <div className="calendar-weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Dates */}
      <div className="calendar-grid">
        {[...Array(firstDay)].map((_, i) => (
          <div key={`empty-${i}`} className="empty"></div>
        ))}

        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateKey = `${year}-${month + 1}-${day}`;
          const showTick = hasTick(dateKey);

          return (
            <div
              key={day}
              className={`calendar-day ${isToday(day) ? "today" : ""}`}
              onClick={() => onSelectDate(dateKey)}
            >
              <span className="day-number">{day}</span>
              {showTick && <span className="tick">✔️</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
