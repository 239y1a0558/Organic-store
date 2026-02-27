import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container" style={{ padding: "40px", minHeight: "200vh" }}>
      <h1>Organic Fruits Store</h1>

      <p>
        Welcome to our organic fruit shop! We provide fresh, natural, and healthy fruits 
        directly from local farms. Enjoy the taste of nature with every bite. Our fruits 
        are carefully selected to ensure the highest quality and nutritional value.
      </p>

      <ul>
        <li>Freshly picked fruits</li>
        <li>100% Organic and natural</li>
        <li>Delivered to your doorstep</li>
      </ul>

      <h2>Our Mission</h2>
      <p>
        Our mission is to promote healthy living by providing access to fresh organic fruits. 
        We aim to support local farmers while offering our customers premium quality produce.
      </p>

      <h2>Why Choose Us?</h2>
      <ul>
        <li>Certified organic fruits</li>
        <li>No harmful chemicals or pesticides</li>
        <li>Locally sourced from trusted farms</li>
        <li>Eco-friendly packaging</li>
      </ul>

      <h2>Health Benefits of Organic Fruits</h2>
      <p>
        Eating organic fruits provides numerous health benefits including:
      </p>
      <ul>
        <li>Boosts immunity</li>
        <li>Rich in vitamins and antioxidants</li>
        <li>Improves digestion</li>
        <li>Reduces risk of chronic diseases</li>
      </ul>

      <h2>Our Services</h2>
      <p>
        We offer convenient delivery services across the city. You can also subscribe 
        for weekly fruit boxes to ensure you never run out of fresh produce.
      </p>

      <h2>Customer Testimonials</h2>
      <p>"The freshest fruits I've ever had! Highly recommend this store." – Priya S.</p>
      <p>"Amazing quality and prompt delivery. My kids love the fruit boxes!" – Ramesh K.</p>

      <h2>Contact Us</h2>
      <p>Email: support@organicfruits.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Working Hours: 9 AM – 7 PM, Monday to Saturday</p>

      <h2>Thank You for Visiting!</h2>
      <p>
        We are committed to providing you with the best organic fruits and a delightful shopping experience.
        Scroll down to read all our information and tips for healthy living.
      </p>
    </div>
  );
}

export default About;
