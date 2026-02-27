import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
  return (
    <div className="hero">
      <h1>🌱 Welcome to Organic Store</h1>
      <p>Fresh & Healthy Products delivered to your doorstep.</p>

      <ul>
        <li>Fruits & Vegetables</li>
        <li>Organic Grains & Pulses</li>
        <li>Dairy & Milk Products</li>
        <li>Herbs & Spices</li>
      </ul>

      <Link to="/products" className="hero-btn">Enter Store</Link>
    </div>
  );
}

export default Landing;

