import "./Products.css";

const products = [
  { id: 1, name: "Organic Apple", price: 70 },
  { id: 2, name: "Organic Banana", price: 60 },
  { id: 3, name: "Organic Grapes", price: 90 },
  { id: 3, name: "Organic Guava", price: 40 },
  { id: 3, name: "Organic vegetables", price: 80 },
  { id: 3, name: "Organic food grains", price: 100 },
];

function Products({ addToCart }) {
  return (
    <div className="products-page">
      <h1>Our Products</h1>

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


