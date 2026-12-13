import React from 'react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/buy" onClick={closeMenu} aria-label="ReCircle home">
          <span className="brand-mark" aria-hidden="true">↻</span>
          <span>re<span>circle</span></span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/buy" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>Buy</NavLink>
          <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
          <NavLink to="/add-product" onClick={closeMenu}>Add Product</NavLink>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <NavLink className="cart-link" to="/cart" onClick={closeMenu} aria-label={`Cart, ${itemCount} items`}>
            <BagIcon />
            <span className="cart-label">Cart</span>
            <span className="cart-count" aria-live="polite">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
