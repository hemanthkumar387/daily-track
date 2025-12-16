import { useState } from "react";
import AddItem from "./components/AddItem";
import CalendarView from "./components/CalendarView";
import DailyModal from "./components/DailyModal";
import SummaryBar from "./components/SummaryBar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [dailyData, setDailyData] = useState({});

  const saveDayData = (date, data) => {
    setDailyData(prev => ({
      ...prev,
      [date]: data
    }));
  };

  const deleteItem = (itemName) => {
    setItems(prev => prev.filter(i => i.name !== itemName));

    setDailyData(prev => {
      const updated = {};
      Object.keys(prev).forEach(date => {
        const day = { ...prev[date] };
        delete day[itemName];
        updated[date] = day;
      });
      return updated;
    });
  };

  return (
    <div className="app">
      <ToastContainer
      position="top-right"
      autoClose={2000}
      hideProgressBar
      closeOnClick
      pauseOnHover
      theme="light"
    />
      <h1>Daily</h1>

      <SummaryBar items={items} dailyData={dailyData} />

      <AddItem
        items={items}
        setItems={setItems}
        onDelete={deleteItem}
      />

      <CalendarView
        onSelectDate={setSelectedDate}
        dailyData={dailyData}
      />

      {selectedDate && (
        <DailyModal
          date={selectedDate}
          items={items}
          existingData={dailyData[selectedDate]}
          onSave={saveDayData}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
}
