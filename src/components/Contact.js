import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}, we received your message!`);
    setName("");
    setMessage("");
  };

  return (
    <div id="contact" style={{ padding: "50px", background: "#fff" }}>
      <h1 style={{ textAlign: "center" }}>Contact Us</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "10px" }}>
        <input type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}/>
        <textarea placeholder="Your Message" value={message} onChange={e => setMessage(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}/>
        <button type="submit" style={{ padding: "10px", borderRadius: "5px", background: "#333", color: "#fff", cursor: "pointer" }}>Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
