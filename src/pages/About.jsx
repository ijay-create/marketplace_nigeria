import React from "react";
import teamImage from "../assets/team.jpg"; // optional image for your team/company

const About = () => {
  return (
    <section className="about-page" style={{ padding: "60px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>About Us</h1>

      <div className="about-content" style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        {/* Text Section */}
        <div style={{ flex: "1 1 400px" }}>
          <h2>Who We Are</h2>
          <p>
            Welcome to our marketplace! We are passionate about connecting buyers and sellers
            with quality products across various categories including Electronics, Fashion,
            Beauty, Sports, and more. Our mission is to provide a seamless and enjoyable
            shopping experience for everyone.
          </p>

          <h2>Our Mission</h2>
          <p>
            To offer a wide range of products with competitive pricing, reliable delivery,
            and exceptional customer service. We aim to make online shopping easy, safe, and
            fun.
          </p>

          <h2>Our Values</h2>
          <ul>
            <li>Customer Satisfaction</li>
            <li>Quality & Authenticity</li>
            <li>Innovation & Growth</li>
            <li>Transparency & Trust</li>
          </ul>
        </div>

        {/* Image Section */}
        <div style={{ flex: "1 1 400px", textAlign: "center" }}>
          <img
            src={teamImage}
            alt="Our Team"
            style={{ maxWidth: "100%", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
