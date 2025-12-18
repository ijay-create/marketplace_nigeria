import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Verification = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.length === 6 || code === "123456") {
      alert("Verified (UI-only)");
      navigate("/marketplace");
    } else {
      alert("Invalid code. For demo use: 123456");
    }
  };

  return (
    <section className="container">
      <div className="auth-card">
        <h2>Verify account</h2>
        <form onSubmit={handleSubmit}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter 6-digit code" maxLength={6} />
          <button className="primary-btn" type="submit">Verify</button>
        </form>
      </div>
    </section>
  );
};

export default Verification;