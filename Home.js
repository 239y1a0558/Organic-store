import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1> Welcome to My Organic Store</h1>

      <img
        src="https://www.shoutlo.com/uploads/articles/header-img-my-fresh-chandigarh-organic-store.jpg"
        alt="Fruits"
        className="home-image"
      />

      <p>
        Discover fresh, natural, and healthy fruits directly from local farms.
        We believe in providing the best organic produce for a healthier lifestyle.
      </p>

      <div className="features">
        <div className="feature-card">
          <h3>Fresh Fruits</h3>
          <p>Handpicked every day for the best quality.</p>
        </div>
        <div className="feature-card">
          <h3>100% Organic</h3>
          <p>No chemicals, pesticides, or artificial additives.</p>
        </div>
        <div className="feature-card">
          <h3>Home Delivery</h3>
          <p>Fresh fruits delivered right to your doorstep.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
