import React, { useState, useMemo, useEffect } from "react";
import { PRODUCTS } from "./data/products";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import "./index.css";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";

export default function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("mini-shop-cart");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("mini-shop-cart", JSON.stringify(cart));
  }, [cart]);

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("title");

  const [category, setCategory] = useState("Alle");

  const [openProduct, setOpenProduct] = useState(null);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = PRODUCTS.filter(
      (p) => category === "Alle" || p.category === category
    )
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    list = list.sort((a, b) =>
      sortBy === "title" ? a.title.localeCompare(b.title) : a.price - b.price
    );

    return list;
  }, [query, sortBy, category]);

  function incQty(id) {
    setCart((prev) => {
      const found = prev.find((it) => it.id === id);
      if (found)
        return prev.map((it) =>
          it.id === id ? { ...it, qty: it.qty + 1 } : it
        );
      const product = PRODUCTS.find((p) => p.id === id);
      return [...prev, { ...product, qty: 1 }];
    });
  }
  function decQty(id) {
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: it.qty - 1 } : it))
        .filter((it) => it.qty > 0)
    );
  }
  function removeItem(id) {
    setCart((prev) => prev.filter((it) => it.id !== id));
  }
  function clearCart() {
    setCart([]);
  }

  return (
    <div className="layout">
      <header className="topbar">
        <h1>FrischBox 🌱</h1>

        <div className="controls">
          <input
            className="input"
            placeholder="Suche… (Name oder Kategorie)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Name (A→Z)</option>
            <option value="price">Preis (niedrig→hoch)</option>
          </select>
          <select
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Alle">Alle</option>
            <option value="Obst">Obst</option>
            <option value="Gemüse">Gemüse</option>
          </select>
        </div>
      </header>

      <main className="content">
        <section className="products">
          <h2>Produkte</h2>
          <div className="grid">
            {visibleProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={incQty}
                onOpen={() => setOpenProduct(p)}
              />
            ))}
          </div>
          {visibleProducts.length === 0 && (
            <div className="empty" style={{ marginTop: 12 }}>
              Keine Treffer gefunden…
            </div>
          )}
        </section>

        <Cart
          items={cart}
          onInc={incQty}
          onDec={decQty}
          onRemove={removeItem}
          onClear={clearCart}
        />
      </main>

      <ProductModal
        product={openProduct}
        onClose={() => setOpenProduct(null)}
        onAdd={incQty}
      />

      <Footer />
    </div>
  );
}
