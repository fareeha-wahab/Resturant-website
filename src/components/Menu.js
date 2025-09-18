import React, { useState } from "react";

const dishes = [
  { name: "Margherita Pizza", price: "$10", image: "https://images.unsplash.com/photo-1601924571037-3d8e24d91a4d?auto=format&fit=crop&w=800&q=80" },
  { name: "Cheeseburger", price: "$8", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" },
  { name: "Pasta Carbonara", price: "$12", image: "https://images.unsplash.com/photo-1603133872879-4c80be1f7b36?auto=format&fit=crop&w=800&q=80" },
];

const Menu = () => {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <div id="menu" style={{ padding: "50px", background: "#fff" }}>
      <h1 style={{ textAlign: "center" }}>Our Menu</h1>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" }}>
        {dishes.map((dish, index) => (
          <div key={index} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "10px", width: "250px", textAlign: "center" }}>
            <img src={dish.image} alt={dish.name} style={{ width: "100%", borderRadius: "10px" }} />
            <h3>{dish.name}</h3>
            <p>{dish.price}</p>
            <button
              onClick={() => setSelectedDish(dish)}
              style={{ padding: "8px 15px", marginTop: "10px", borderRadius: "5px", background: "#333", color: "#fff", border: "none", cursor: "pointer" }}
            >
              Order Now
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedDish && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: "30px", borderRadius: "10px", textAlign: "center", width: "300px" }}>
            <h2>Order {selectedDish.name}</h2>
            <p>Price: {selectedDish.price}</p>
            <button onClick={() => { alert(`You ordered: ${selectedDish.name}`); setSelectedDish(null); }} style={{ margin: "5px", padding: "8px 15px", cursor: "pointer" }}>Confirm</button>
            <button onClick={() => setSelectedDish(null)} style={{ margin: "5px", padding: "8px 15px", cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
