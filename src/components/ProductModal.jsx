import React from "react";

export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null; 

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Schließen" onClick={onClose}>✖</button>

        <div style={{ fontSize: 56, marginBottom: 8 }}>{product.emoji}</div>
        <h2 style={{ margin: "4px 0" }}>{product.title}</h2>
        <div className="muted" style={{ marginBottom: 8 }}>{product.category}</div>
        <p style={{ margin: "8px 0 12px" }}>{product.description}</p>
        <div className="price" style={{ marginBottom: 12 }}>{product.price.toFixed(2)} €</div>

        <button
          className="btn add"
          onClick={() => onAdd(product.id)}
          aria-label="In den Warenkorb"
        >
          <span className="plus-icon">+</span> In den Warenkorb
        </button>
      </div>
    </div>
  );
}
