import React from "react";
import products from "./data/products";
import ProductCard from "./ProductCard";

function ProductList({ addToCart }) {
    return (
        <div className="d-flex flex-wrap">
            {products.map((item) => (
                <ProductCard
                    key={item.id}
                    product={item}
                    addToCart={addToCart}
                />
            ))}
        </div>
    );
}

export default ProductList;