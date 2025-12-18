import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import logo from "../assets/logo.svg.png";
import { CartContext } from "../context/CartContext";

const MainNav = () => {
  const [q, setQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/marketplace?q=${encodeURIComponent(q)}`);
    setMenuOpen(false);
  };

  return (
    <nav className="main-nav">
      <div className="nav-container">

        {/* 🔹 Burger Icon (Mobile) */}
        <button
          className="burger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* LOGO */}
        <Link to="/" className="logo">
          <img src={logo} alt="logo" className="logo-img" />
          <span>Marketplace Nigeria</span>
        </Link>

        {/* SEARCH BAR (Desktop) */}
        <form className="search-wrap desktop-only" onSubmit={handleSearch}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, brands and categories"
          />
          <button type="submit" className="search-btn">
            <FaSearch />
          </button>
        </form>

        {/* ICONS (Desktop) */}
        <div className="nav-icons desktop-only">
          <Link to="/login" className="nav-link">
            <FaUser />
            <span>Account</span>
          </Link>

          <Link to="/cart" className="nav-link">
            <FaShoppingCart />
            <span>Cart ({cart.length})</span>
          </Link>
        </div>
      </div>

      {/* 🔹 Mobile Menu Drawer */}
      {menuOpen && (
        <div className="mobile-menu">
          <form className="search-wrap mobile-search" onSubmit={handleSearch}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
            />
          </form>

          <Link to="/account" onClick={() => setMenuOpen(false)}>
            Account
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Cart ({cart.length})
          </Link>

          <Link to="/sell" onClick={() => setMenuOpen(false)}>
            Sell on Marketplace
          </Link>

          <Link to="/help" onClick={() => setMenuOpen(false)}>
            Help
          </Link>

          <Link to="/logout" onClick={() => setMenuOpen(false)}>
            Logout
          </Link>
        </div>
      )}
    </nav>
  );
};

export default MainNav;
