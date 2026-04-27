import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <img src={product.image} className="card-img-top" alt="mouse" />
      <div className="card-body">
        <h5>{product.name}</h5>
        <p>₹{product.price}</p>
        <button 
          className="btn btn-primary"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;