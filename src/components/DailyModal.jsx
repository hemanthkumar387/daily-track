import { useState } from "react";
import "../styles/modal.css";

export default function DailyModal({
  date,
  items,
  existingData = {},
  onSave,
  onClose
}) {
  const [status, setStatus] = useState(existingData);

  const updateStatus = (item, value) => {
    setStatus(prev => ({ ...prev, [item]: value }));
  };

  const hasItems = items.length > 0;

  return (
    <div className="modal-overlay">
      <div className="modal">

        {/* Header */}
        <div className="modal-header">
          <h3>{date}</h3>
          <button className="close-icon" onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="item-list">
          {hasItems ? (
            items.map(item => (
              <div className="row" key={item.name}>
                <span className="item-name">{item.name}</span>

                <div className="btn-group">
                  <button
                    className={`status-btn yes ${
                      status[item.name] === true ? "active" : ""
                    }`}
                    onClick={() => updateStatus(item.name, true)}
                  >
                    ✔
                  </button>

                  <button
                    className={`status-btn no ${
                      status[item.name] === false ? "active" : ""
                    }`}
                    onClick={() => updateStatus(item.name, false)}
                  >
                    ✖
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No items added yet</p>
              <span>Add items to start tracking</span>
            </div>
          )}
        </div>

        {/* Footer */}
        {hasItems && (
          <div className="actions">
            <button
              className="save"
              onClick={() => {
                onSave(date, status);
                onClose();
              }}
            >
              Save
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
