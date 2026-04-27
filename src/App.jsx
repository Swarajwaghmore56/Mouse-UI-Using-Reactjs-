import React, { useState, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// PUBLIC images
const productsData = [
  { id: 1, name: "Gaming Mouse", price: 999, img: "/gamingimage.jpg" },
  { id: 2, name: "Wireless Mouse", price: 799, img: "/WirelessMouse.jpg" },
  { id: 3, name: "RGB Mouse", price: 1299, img: "/RGB Mouse.jpg" },
  { id: 4, name: "Office Mouse", price: 499, img: "/officemouse.jpg" },
  { id: 5, name: "Ergonomic Mouse", price: 1499, img: "/image5.jpg" },
  { id: 6, name: "Bluetooth Mouse", price: 899, img: "/bmouse.jpg" }
];

// Navbar
function Navbar({ count }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 shadow">
      <h4 className="text-white">🖱️ Mouse Store</h4>

      <button className="btn btn-warning position-relative fw-bold">
        🛒 Cart
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {count}
        </span>
      </button>
    </nav>
  );
}

// Product Card
function ProductCard({ product, addToCart }) {
  return (
    <div className="card product-card shadow">
      <img src={product.img} className="card-img-top" alt="mouse" />

      <div className="card-body text-center">
        <h5>{product.name}</h5>
        <p className="fw-bold text-success">₹{product.price}</p>

        <button
          className="btn btn-primary w-100 add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [cart, setCart] = useState([]);
  const countRef = useRef(0);

  const addToCart = (product) => {
    setCart([...cart, product]);
    countRef.current += 1;

    const msg = document.getElementById("toast-msg");
    msg.innerText = product.name + " added!";
    msg.style.display = "block";

    setTimeout(() => {
      msg.style.display = "none";
    }, 1500);
  };

  return (
    <div>
      <Navbar count={countRef.current} />

      {/* Toast */}
      <div id="toast-msg" className="toast-msg"></div>

      {/* GRID LAYOUT */}
      <div className="container mt-4">
        <div className="row">
          {productsData.map((p) => (
            <div className="col-md-4 mb-4 d-flex justify-content-center">
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .product-card {
          width: 100%;
          max-width: 18rem;
          border-radius: 15px;
          overflow: hidden;
          transition: 0.3s;
        }

        /* ✅ FIXED IMAGE SIZE */
        .card-img-top {
          height: 200px;
          object-fit: cover;
        }

        .product-card:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .add-btn {
          transition: 0.3s;
        }

        .add-btn:hover {
          background-color: green;
          transform: scale(1.05);
        }

        .toast-msg {
          position: fixed;
          top: 20px;
          right: 20px;
          background: black;
          color: white;
          padding: 10px 20px;
          border-radius: 10px;
          display: none;
          z-index: 999;
        }
      `}</style>
    </div>
  );
}

export default App;