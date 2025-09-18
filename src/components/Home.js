import React, { useState } from "react";

const Home = () => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div id="home" style={{ padding: "50px", textAlign: "center", background: "#f2f2f2" }}>
      <h1>Welcome to My Restaurant</h1>
      <p>Delicious food served with love!</p>

      <button
        onClick={() => setShowOptions(!showOptions)}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
          borderRadius: "5px",
          background: "#333",
          color: "#fff",
          border: "none"
        }}
      >
        Home Options
      </button>

      {showOptions && (
        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => document.getElementById("menu").scrollIntoView({ behavior: "smooth" })}
            style={{ margin: "5px", padding: "8px 15px", borderRadius: "5px", cursor: "pointer" }}
          >
            View Menu
          </button>

          <button
            onClick={() => alert("Special Offers: 20% off today!")}
            style={{ margin: "5px", padding: "8px 15px", borderRadius: "5px", cursor: "pointer" }}
          >
            Special Offers
          </button>

          <button
            onClick={() => alert("Booking a table. Please contact us!")}
            style={{ margin: "5px", padding: "8px 15px", borderRadius: "5px", cursor: "pointer" }}
          >
            Book a Table
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
