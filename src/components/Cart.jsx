import React from "react";
import CartItem from "./CartItem";

export default function Cart({ items, onInc, onDec, onRemove, onClear }) {
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  const DISCOUNT_RATE = 0.1;
  const ELIGIBLE = total >= 10;
  const discount = ELIGIBLE ? total * DISCOUNT_RATE : 0;
  const grandTotal = total - discount;

  return (
    <aside className="cart">
      <h2>🛒 Warenkorb</h2>

      {items.length === 0 ? (
        <div className="empty">Dein Warenkorb ist leer</div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((it) => (
              <CartItem
                key={it.id}
                item={it}
                onInc={onInc}
                onDec={onDec}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="cart-footer">
            <div className="total">
              Gesamt: <b>{total.toFixed(2)} €</b>
              {ELIGIBLE && (
                <>
                  <div className="discount">
                    Rabatt (10 %): <b>-{discount.toFixed(2)} €</b>
                  </div>
                  <div className="grand">
                    Endsumme: <b>{grandTotal.toFixed(2)} €</b>
                  </div>
                </>
              )}
              <div className="hint">
                Ab 10 € erhältst du automatisch 10 % Rabatt.
              </div>
            </div>

            <div className="row">
              <button className="btn warning" onClick={onClear}>
                Leeren
              </button>
              <button
                className="btn success"
                onClick={() => alert("Zahlung simuliert ✅")}
              >
                Kaufen
              </button>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
