import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login submitted (UI-only)");
    navigate("/marketplace");
  };

  return (
    <section className="container">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button className="primary-btn" type="submit">Login</button>
        </form>
        <p style={{ marginTop: 12 }}>Don't have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </section>
  );
};

export default Login;