import "../styles/summary.css";

export default function SummaryBar({ items, dailyData }) {
    return (
        <div className="summary">
            <h3>Monthly Summary</h3>

            {items.length === 0 && <p>No items added</p>}

            {items.map(item => {
                let days = 0;

                Object.values(dailyData).forEach(day => {
                    if (day[item.name]) days++;
                });

                const total = days * item.price;

                return (
                    <div key={item.name} className="summary-row">
                        <div className="left">
                            <strong className="item-name">{item.name}</strong>
                            <div className="sub">
                                {days} days × ₹{item.price}
                            </div>
                        </div>
                        <div className="amount">₹{total}</div>
                    </div>
                );
            })}
        </div>
    );
}
