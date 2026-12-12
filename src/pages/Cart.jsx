import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;

export default function Cart() {
  const { items, itemCount, updateQuantity, removeFromCart } = useCart();
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <main className="cart-page">
      <div className="page-heading">
        <span className="eyebrow">Your thoughtful finds</span>
        <h1>Your cart <span className="cart-total-count">({itemCount})</span></h1>
      </div>
      {items.length === 0 ? (
        <section className="empty-cart">
          <span className="empty-icon" aria-hidden="true">↻</span>
          <h2>Your cart is ready for a second chance.</h2>
          <p>Find something lovely and give it a new home.</p>
          <Link className="button button-primary" to="/buy">Explore pre-loved finds</Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div className="cart-item-info">
                  <span className="product-category">{item.category}</span>
                  <h2>{item.name}</h2>
                  <span className="cart-item-price">{formatPrice(item.price)}</span>
                  <button className="text-button remove-item" onClick={() => removeFromCart(item.id)} type="button">Remove</button>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity <= 1} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </article>
            ))}
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div><span>Items ({itemCount})</span><strong>{formatPrice(subtotal)}</strong></div>
            <div><span>Delivery</span><strong className="free-delivery">Free</strong></div>
            <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p>Every pre-loved purchase gives a good product a longer life.</p>
            <button type="button" className="button button-primary checkout-button" onClick={() => window.alert('Checkout can be connected to your payment module.')}>Continue to checkout <span aria-hidden="true">→</span></button>
            <Link className="continue-shopping" to="/buy">Continue shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
