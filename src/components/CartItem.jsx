import React from "react";

export default function CartItem({ item, onInc, onDec, onRemove }) {
  const subtotal = item.price * item.qty;
  return (
    <div className="cart-item">
      <div className="left">
        <div className="emoji small">{item.emoji}</div>
        <div>
          <div className="title">{item.title}</div>
          <div className="muted">
            {item.price.toFixed(2)} € × {item.qty} ={" "}
            <b>{subtotal.toFixed(2)} €</b>
          </div>
        </div>
      </div>
      <div className="actions">
        <button className="btn ghost" onClick={() => onDec(item.id)}>
          −
        </button>
        <span className="qty">{item.qty}</span>
        <button className="btn ghost" onClick={() => onInc(item.id)}>
          +
        </button>
        <button className="btn danger" onClick={() => onRemove(item.id)}>
          Entfernen
        </button>
      </div>
    </div>
  );
}
