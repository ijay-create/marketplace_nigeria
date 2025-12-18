import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signup submitted (UI-only)");
    navigate("/verify");
  };

  return (
    <section className="container">
      <div className="auth-card">
        <h2>Create account</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone" required />
          <input type="password" placeholder="Password" required />
          <button className="primary-btn" type="submit">Continue</button>
        </form>
        <p style={{ marginTop: 12 }}>Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </section>
  );
};

export default Signup;