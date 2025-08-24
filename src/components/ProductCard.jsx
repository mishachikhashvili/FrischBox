import React from "react";

export default function ProductCard({ product, onAdd, onOpen }) {
  return (
    <div className="card" onClick={onOpen}>
      <div className="emoji">{product.emoji}</div>
      <h3>{product.title}</h3>
      <div className="muted">{product.category}</div>
      <div>{product.price.toFixed(2)} €</div>
      {onAdd && (
        <button
          className="btn add"
          onClick={(e) => {
            e.stopPropagation(); 
            onAdd(product.id);
          }}
        >
          <span className="plus-icon">+</span> In den Warenkorb
        </button>
      )}
    </div>
  );
}
