import React, { useState } from "react";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav style={{ padding: "10px 20px", background: "#333", color: "#fff", position: "sticky", top: 0, zIndex: 1000 }}>
      <h2 style={{ display: "inline-block", marginRight: "50px" }}>My Restaurant</h2>
      <ul style={{ listStyle: "none", display: "inline-block", margin: 0, padding: 0 }}>
        {/* Home dropdown */}
        <li 
          style={{ display: "inline-block", marginRight: "20px", position: "relative", cursor: "pointer" }}
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <span style={{ color: "#fff" }}>Home ▼</span>
          {showDropdown && (
            <ul style={{
              position: "absolute",
              top: "30px",
              left: 0,
              background: "#444",
              listStyle: "none",
              padding: "10px",
              borderRadius: "5px",
              minWidth: "150px"
            }}>
              <li style={{ padding: "5px 0", cursor: "pointer", color: "#fff" }} onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })}>Home Page</li>
              <li style={{ padding: "5px 0", cursor: "pointer", color: "#fff" }} onClick={() => document.getElementById("menu").scrollIntoView({ behavior: "smooth" })}>View Menu</li>
              <li style={{ padding: "5px 0", cursor: "pointer", color: "#fff" }} onClick={() => alert("Special Offers: 20% off today!")}>Special Offers</li>
            </ul>
          )}
        </li>

        <li style={{ display: "inline", marginRight: "20px", cursor: "pointer" }}>
          <a href="#menu" style={{ color: "#fff", textDecoration: "none" }}>Menu</a>
        </li>
        <li style={{ display: "inline", marginRight: "20px", cursor: "pointer" }}>
          <a href="#about" style={{ color: "#fff", textDecoration: "none" }}>About</a>
        </li>
        <li style={{ display: "inline", cursor: "pointer" }}>
          <a href="#contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

