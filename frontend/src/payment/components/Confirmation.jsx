import { Check, Leaf, Package, ArrowLeft } from "lucide-react";
import { money } from "../data";

export default function Confirmation({ order, onBack }) {
  return (
    <main className="confirmation-wrap">
      <div className="confirmation-card">
        <div className="success-mark"><Check size={34} strokeWidth={2.5} /></div>
        <span className="eyebrow">ORDER RECEIVED</span>
        <h1>{order.paymentMethod === "cod" ? "Your order is confirmed!" : "Demo checkout complete!"}</h1>
        <p className="confirmation-sub">{order.paymentMethod === "cod" ? "Your order is placed. Pay when it reaches your doorstep." : "This is a frontend demo confirmation, not a real payment transaction."}</p>
        <div className="order-id"><span>ORDER REFERENCE</span><strong>{order.id}</strong></div>
        <div className="confirmation-total"><span>Order total</span><strong>{money(order.total)}</strong></div>
        <div className="confirmation-details">
          <div><Package size={18} /><span><strong>{order.items.length} product types</strong><small>Order summary saved in this browser session</small></span></div>
          <div><Leaf size={18} /><span><strong>Giving products a second life</strong><small>Thanks for choosing circular shopping</small></span></div>
        </div>
        <button className="secondary-button" onClick={onBack}><ArrowLeft size={17} /> Back to checkout demo</button>
      </div>
    </main>
  );
}