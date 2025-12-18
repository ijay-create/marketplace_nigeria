import React from "react";
import { Link } from "react-router-dom";

const TopNav = () => {
  const isLoggedIn = !!localStorage.getItem("token"); // simple auth check

  return (
    <div className="top-nav">
      <div className="container top-nav-inner">
        {/* Left links */}
        <ul className="top-nav-left">
          <li><Link to="/sell">Sell on Marketplace</Link></li>
          <li><Link to="/help">Help</Link></li>
          <li><Link to="/track-order">Track Order</Link></li>
          <li><Link to="/customer-care">Customer Care</Link></li>
        </ul>

        {/* Right auth links */}
        <ul className="top-nav-right">
          {isLoggedIn ? (
            <li>
              <Link to="/logout">Logout</Link>
            </li>
          ) : (
            <>
              <Link to="/logout">Logout</Link>
              {/* <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Sign Up</Link></li> */}
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default TopNav;
