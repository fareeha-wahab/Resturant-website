import React from "react";

const Footer = () => (
  <footer style={{ background: "#333", color: "#fff", textAlign: "center", padding: "20px", marginTop: "50px" }}>
    <p>&copy; {new Date().getFullYear()} My Restaurant. All rights reserved.</p>
  </footer>
);

export default Footer;
