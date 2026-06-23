import './App.css';

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🛒 ShopEasy</div>

        <div className="search">
          <input type="text" placeholder="Search products..." />
        </div>

        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>Cart 🛒</li>
          <li>Login</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Big Sale - Up To 50% OFF</p>
      </div>

      {/* Products */}
      <h2 className="section-title">Featured Products</h2>

      <div className="products">

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
            alt="Headphones"
          />
          <h2>Wireless Headphones</h2>
          <p>₹999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
            alt="Watch"
          />
          <h2>Smart Watch</h2>
          <p>₹1999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1589003077984-894e133dabab?w=300"
            alt="Speaker"
          />
          <h2>Bluetooth Speaker</h2>
          <p>₹1499</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
            alt="Shoes"
          />
          <h2>Sports Shoes</h2>
          <p>₹2499</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300"
            alt="Camera"
          />
          <h2>Digital Camera</h2>
          <p>₹9999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300"
            alt="Phone"
          />
          <h2>Smart Phone</h2>
          <p>₹15999</p>
          <button>Add to Cart</button>
        </div>

      </div>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>

        <p>
          Welcome to ShopEasy! We provide high-quality electronics,
          gadgets and accessories at affordable prices.
        </p>

        <p>
          Our mission is to make online shopping simple,
          secure and enjoyable for everyone.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>

        <p>Email: support@shopeasy.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Vijayawada, Andhra Pradesh, India</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ShopEasy. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;