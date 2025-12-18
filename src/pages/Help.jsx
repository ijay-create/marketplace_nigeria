import React from "react";

const Help = () => (
  <div className="help-page container">
    <h1>Help Center</h1>
    <p>Welcome to our Help Center! Here you can find answers to frequently asked questions and guides to help you navigate Marketplace Nigeria.</p>

    <section>
      <h2>Account & Login</h2>
      <ul>
        <li>How do I create an account?</li>
        <li>How do I reset my password?</li>
        <li>How do I verify my email?</li>
      </ul>
    </section>

    <section>
      <h2>Orders & Payments</h2>
      <ul>
        <li>How do I track my order?</li>
        <li>What payment methods are accepted?</li>
        <li>How do I cancel or return an order?</li>
      </ul>
    </section>

    <section>
      <h2>Products & Listings</h2>
      <ul>
        <li>How do I search for products?</li>
        <li>How do I list an item for sale?</li>
        <li>How do I report a problem with a listing?</li>
      </ul>
    </section>
  </div>
);

export default Help;
