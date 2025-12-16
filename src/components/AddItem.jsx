import { useState } from "react";
import { toast } from "react-toastify";
import "../styles/addItem.css";

export default function AddItem({ items, setItems, onDelete }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const addItem = () => {
        if (!name.trim() || !price) return;

        const trimmedName = name.trim();
        const formattedName =
            trimmedName.charAt(0).toUpperCase() +
            trimmedName.slice(1).toLowerCase();

        // 🔍 duplicate check (case-insensitive)
        const alreadyExists = items.some(
            item => item.name.toLowerCase() === formattedName.toLowerCase()
        );

        if (alreadyExists) {
            toast.error("Item already exists");
            return;
        }

        setItems([
            ...items,
            { name: formattedName, price: Number(price) }
        ]);

        setName("");
        setPrice("");
    };

    return (
        <div className="add-item-container">
            <h3 className="section-title">Daily Items</h3>

            <div className="available-items">
                {items.map(item => (
                    <div key={item.name} className="item-pill">
                        <div className="item-info">
                            <span className="item-name">{item.name}</span>
                            <span className="item-price">₹{item.price}/day</span>
                        </div>
                        <button
                            className="delete-btn"
                            onClick={() => onDelete(item.name)}
                            aria-label="Delete item"
                        >
                            🗑️
                        </button>
                    </div>
                ))}
            </div>

            <div className="add-item">
                <input
                    placeholder="Item name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price/day"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <button onClick={addItem}>Add</button>
            </div>
        </div>
    );
}
