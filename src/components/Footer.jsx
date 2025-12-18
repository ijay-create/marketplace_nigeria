import React from "react";

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      
      {/* LEFT COLUMN */}
      <div className="footer-col">
        <h3>Marketplace Nigeria</h3>
        <p>Connecting Nigerians. Creating Opportunities.</p>
      </div>

      {/* CUSTOMER CARE */}
      <div className="footer-col">
        <h4>Customer Care</h4>
        <ul>
          <li><a href="/help">Help Center</a></li>
          <li><a href="/track-order">Track Your Order</a></li>
          <li><a href="/customer-care">Contact Us</a></li>
        </ul>
      </div>

      {/* ABOUT */}
      <div className="footer-col">
        <h4>About</h4>
        <ul>
          <li><a href="/sell">Sell on Marketplace</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/careers">Careers</a></li>
        </ul>
      </div>

      {/* FOLLOW US */}
      <div className="footer-col">
        <h4>Follow Us</h4>
        <ul className="social-links">
          <li><a href="https://facebook.com" target="_blank">Facebook</a></li>
          <li><a href="https://twitter.com" target="_blank">Twitter</a></li>
          <li><a href="https://instagram.com" target="_blank">Instagram</a></li>
        </ul>
      </div>

    </div>

    <div className="footer-bottom container">
      © {new Date().getFullYear()} Marketplace Nigeria. All rights reserved.
    </div>
  </footer>
);

export default Footer;
