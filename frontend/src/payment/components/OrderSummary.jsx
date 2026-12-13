import { Leaf, PackageCheck } from "lucide-react";
import { money } from "../data";

export default function OrderSummary({ items, delivery, total }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="summary-card">
      <div className="summary-heading">
        <div>
          <span className="eyebrow">YOUR BASKET</span>
          <h2>Order summary</h2>
        </div>
        <span className="item-count">{items.reduce((n, item) => n + item.quantity, 0)} items</span>
      </div>

      <div className="product-list">
        {items.map((item) => (
          <div className="product-row" key={item.id}>
            <div className={`product-art ${item.color}`} aria-hidden="true">{item.icon}</div>
            <div className="product-info">
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
              <small>Qty: {item.quantity}</small>
            </div>
            <strong className="product-price">{money(item.price * item.quantity)}</strong>
          </div>
        ))}
      </div>

      <div className="summary-lines">
        <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
        <div><span>Delivery</span><strong>{delivery === 0 ? "FREE" : money(delivery)}</strong></div>
        <div className="total-line"><span>Total to pay</span><strong>{money(total)}</strong></div>
      </div>

      <div className="impact-note">
        <span className="impact-icon"><Leaf size={17} /></span>
        <p><strong>A purchase with a purpose.</strong><br />Choosing pre-loved gives useful things a second life.</p>
      </div>
      <div className="secure-note"><PackageCheck size={15} /> Secure checkout · Demo frontend</div>
    </aside>
  );
}