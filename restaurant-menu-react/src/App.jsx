
import React, { useState, useMemo } from "react";
import {
  Search,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Star,
  Leaf,
  ArrowRight,
  Utensils,
  Trash2,
  CheckCircle2,
  Menu as MenuIcon
} from "lucide-react";

import { categories, menuItems } from "./data";

const money = (value) =>
  `₹${value.toLocaleString("en-IN")}`;

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesSearch =
        `${item.name} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase().trim());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartItems = menuItems.filter(
    (item) => cart[item.id] > 0
  );

  const itemCount = Object.values(cart).reduce(
    (sum, qty) => sum + qty,
    0
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * cart[item.id],
    0
  );

  const delivery =
    subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 30;

  const total = subtotal + delivery;

  function updateCart(id, change) {
    setOrderPlaced(false);

    setCart((current) => {
      const nextQty = (current[id] || 0) + change;
      const updated = { ...current };

      if (nextQty <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQty;
      }

      return updated;
    });
  }

  function placeOrder() {
    if (itemCount === 0) return;

    setOrderPlaced(true);
    setCart({});
  }

  return (
    <div className="app-shell">

      {/* Announcement */}
      <div className="announcement">
        <span>✦</span> GOOD FOOD, GOOD MOOD <span>✦</span>
        <b>Free delivery on orders above ₹499</b>
      </div>

      {/* Header */}
      <header className="site-header">

        <a className="brand" href="#home">
          <span className="brand-mark">
            <Utensils size={20} />
          </span>

          <span>
            <strong>saffron<span>&</span>sage</strong>
            <small>KITCHEN • CAFÉ • GOOD TIMES</small>
          </span>
        </a>

        <nav className={mobileMenu ? "main-nav open" : "main-nav"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>
            Home
          </a>
          <a href="#menu" onClick={() => setMobileMenu(false)}>
            Our Menu
          </a>
          <a href="#story" onClick={() => setMobileMenu(false)}>
            Our Story
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={18} />
            <span>Your order</span>
            {itemCount > 0 && <b>{itemCount}</b>}
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <main id="home">

        {/* Hero */}
        <section className="hero">

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              FRESHLY MADE, ALWAYS
            </div>

            <h1>
              A little bite
              <br />
              of <em>happiness.</em>
            </h1>

            <p>
              Thoughtful ingredients, big flavours and the kind
              of food that makes your day a little brighter.
            </p>

            <a className="primary-cta" href="#menu">
              Explore the menu <ArrowRight size={17} />
            </a>

            <div className="hero-notes">
              <span><Leaf size={15} /> Fresh ingredients</span>
              <span><Star size={15} /> Made with love</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="hero-food">🍕</div>

            <div className="floating-note note-top">
              <span>✦</span> Made fresh daily
            </div>

            <div className="floating-note note-bottom">
              <strong>4.9/5</strong>
              <span>Guest favourite</span>
              <span className="mini-stars">★★★★★</span>
            </div>

            <div className="hero-spark spark-one">✳</div>
            <div className="hero-spark spark-two">✦</div>
          </div>

          <div className="hero-bottom-label">
            A GOOD PLACE TO EAT <span>—</span> A BETTER PLACE TO BE
          </div>
        </section>

        {/* Menu */}
        <section className="menu-section" id="menu">

          <div className="section-top">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                MADE FOR YOUR CRAVINGS
              </div>

              <h2>
                Find your <em>favourite.</em>
              </h2>

              <p>Something delicious is waiting for you.</p>
            </div>

            <div className="menu-search">
              <Search size={18} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search dishes"
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="category-row">
            <div className="category-tabs">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "category-chip active"
                      : "category-chip"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <span className="item-count">
              {visibleItems.length} delicious things
            </span>
          </div>

          {visibleItems.length > 0 ? (
            <div className="food-grid">
              {visibleItems.map((item) => (
                <article className="food-card" key={item.id}>

                  <div className={`food-art ${item.color}`}>
                    {item.tag && (
                      <span className="food-tag">{item.tag}</span>
                    )}

                    <span className="food-emoji" role="img">
                      {item.emoji}
                    </span>

                    <span className="art-decoration">✳</span>
                  </div>

                  <div className="food-details">

                    <div className="food-meta">
                      <span>{item.category}</span>
                      <span>
                        <Star size={13} fill="currentColor" />
                        {item.rating}
                      </span>
                    </div>

                    <h3>{item.name}</h3>
                    <p>{item.description}</p>

                    <div className="food-footer">
                      <strong>{money(item.price)}</strong>

                      {cart[item.id] ? (
                        <div className="quantity-control">
                          <button
                            onClick={() => updateCart(item.id, -1)}
                          >
                            <Minus size={14} />
                          </button>

                          <b>{cart[item.id]}</b>

                          <button
                            onClick={() => updateCart(item.id, 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          className="add-to-cart"
                          onClick={() => updateCart(item.id, 1)}
                        >
                          <Plus size={15} /> Add
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>🍽️</span>
              <h3>No dishes found</h3>
              <p>Try another search or choose a different category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Show all dishes
              </button>
            </div>
          )}
        </section>

        {/* Story */}
        <section className="story-strip" id="story">
          <div className="story-icon">♡</div>

          <div>
            <span>OUR LITTLE PHILOSOPHY</span>
            <h2>
              Good food brings us <em>together.</em>
            </h2>
            <p>
              We believe the best moments happen around a table.
              So we keep things fresh, simple and full of flavour.
            </p>
          </div>

          <a href="#menu">
            Find your bite <ArrowRight size={16} />
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <Utensils size={18} />
          </span>

          <span>
            <strong>saffron<span>&</span>sage</strong>
            <small>KITCHEN • CAFÉ • GOOD TIMES</small>
          </span>
        </a>

        <p>
          Made with care, served with a smile.
          <span>© 2026 Saffron & Sage</span>
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div
          className="drawer-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setCartOpen(false);
            }
          }}
        >
          <aside className="cart-drawer">

            <div className="drawer-header">
              <div>
                <span className="eyebrow">YOUR GOODIES</span>
                <h2>Your order ({itemCount})</h2>
              </div>

              <button
                className="close-drawer"
                onClick={() => setCartOpen(false)}
              >
                <X />
              </button>
            </div>

            {orderPlaced && (
              <div className="success-message">
                <CheckCircle2 size={18} />
                Demo order placed successfully!
              </div>
            )}

            {cartItems.length > 0 ? (
              <>
                <div className="drawer-items">
                  {cartItems.map((item) => (
                    <div className="drawer-item" key={item.id}>

                      <div className={`drawer-emoji ${item.color}`}>
                        {item.emoji}
                      </div>

                      <div className="drawer-item-info">
                        <strong>{item.name}</strong>
                        <small>{money(item.price)} each</small>

                        <div className="quantity-control">
                          <button
                            onClick={() => updateCart(item.id, -1)}
                          >
                            <Minus size={13} />
                          </button>

                          <b>{cart[item.id]}</b>

                          <button
                            onClick={() => updateCart(item.id, 1)}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <strong className="line-total">
                        {money(item.price * cart[item.id])}
                      </strong>

                      <button
                        className="remove-item"
                        onClick={() => updateCart(item.id, -cart[item.id])}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bill">
                  <div>
                    <span>Subtotal</span>
                    <b>{money(subtotal)}</b>
                  </div>

                  <div>
                    <span>Delivery</span>
                    <b>{delivery === 0 ? "FREE" : money(delivery)}</b>
                  </div>

                  {subtotal > 0 && subtotal < 499 && (
                    <small>
                      Add {money(499 - subtotal)} more for free delivery.
                    </small>
                  )}

                  <div className="bill-total">
                    <span>Total</span>
                    <strong>{money(total)}</strong>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={placeOrder}
                  >
                    Place demo order <ArrowRight size={17} />
                  </button>

                  <p className="demo-note">
                    Demo only — no payment or real order is processed.
                  </p>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span>🛍️</span>
                <h3>Your bag is taking a break.</h3>
                <p>Add something tasty from our menu.</p>

                <button onClick={() => setCartOpen(false)}>
                  Explore menu
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
