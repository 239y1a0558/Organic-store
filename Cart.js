import "./Cart.css";

function Cart({ cart }) {
  return (
    <div style={{ padding: "40px", minHeight: "200vh" }}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>
            {item.name} - ₹{item.price}
          </p>
        ))
      )}

      <h3>
        Total: ₹{cart.reduce((sum, i) => sum + i.price, 0)}
      </h3>

      {/* EXTRA CONTENT FOR SCROLLING */}
      <hr />

      <h2>Order Information</h2>
      <p>We deliver across India within 3–5 working days.</p>
      <p>Free delivery for orders above ₹999.</p>
      <p>Cash on Delivery and Online Payments accepted.</p>

      <h2>Return Policy</h2>
      <p>Items can be returned within 7 days of delivery.</p>
      <p>Products must be unused and in original packaging.</p>
      <p>Refunds will be processed within 5 business days.</p>

      <h2>Customer Support</h2>
      <p>Email: support@myshop.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Working hours: 9 AM – 8 PM</p>

      <h2>Why Shop With Us?</h2>
      <p>✔ Best quality products</p>
      <p>✔ Secure payments</p>
      <p>✔ Fast delivery</p>
      <p>✔ Easy returns</p>

      <h2>Thank You!</h2>
      <p>
        Thank you for shopping with us. Scroll to explore all the
        information on this page.
      </p>
    </div>
  );
}

export default Cart;
