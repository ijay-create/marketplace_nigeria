import React from "react";

const CustomerCare = () => (
  <div className="customer-care-page container">
    <h1>Customer Care</h1>
    <p>Our Customer Care team is here to help you with any questions or issues. Reach out using any of the channels below.</p>

    <section>
      <h2>Contact Us</h2>
      <ul>
        <li>Phone: +234 800 123 4567</li>
        <li>Email: support@marketplaceng.com</li>
        <li>Live Chat: Click the chat icon on the bottom right</li>
      </ul>
    </section>

    <section>
      <h2>Operating Hours</h2>
      <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
      <p>Saturday: 9:00 AM – 1:00 PM</p>
      <p>Sunday: Closed</p>
    </section>

    <section>
      <h2>FAQs</h2>
      <ul>
        <li>How do I report a problem with an order?</li>
        <li>How do I request a refund?</li>
        <li>How do I escalate an issue to management?</li>
      </ul>
    </section>
  </div>
);

export default CustomerCare;
