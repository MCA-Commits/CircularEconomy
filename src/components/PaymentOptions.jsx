import { Banknote, CreditCard, Smartphone } from "lucide-react";

const methods = [
  { id: "upi", title: "UPI", subtitle: "GPay, PhonePe, Paytm", icon: Smartphone, tag: "POPULAR" },
  { id: "card", title: "Credit / Debit card", subtitle: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "cod", title: "Cash on Delivery", subtitle: "Pay when your order arrives", icon: Banknote },
];

export default function PaymentOptions({ value, onChange }) {
  return (
    <section className="panel payment-panel">
      <div className="section-heading">
        <span className="step-number">02</span>
        <div><span className="eyebrow">PAYMENT METHOD</span><h2>How would you like to pay?</h2></div>
      </div>
      <div className="payment-options">
        {methods.map(({ id, title, subtitle, icon: Icon, tag }) => (
          <button type="button" key={id} className={`payment-option ${value === id ? "selected" : ""}`} onClick={() => onChange(id)} aria-pressed={value === id}>
            <span className="payment-icon"><Icon size={20} /></span>
            <span className="payment-copy"><strong>{title}</strong><small>{subtitle}</small></span>
            {tag && <span className="popular-tag">{tag}</span>}
            <span className="radio-dot">{value === id && <span />}</span>
          </button>
        ))}
      </div>
      <div className="gateway-hint">
        {value === "upi" && "UPI checkout will be opened by a payment gateway when the backend is connected."}
        {value === "card" && "Card details must be entered only in the payment gateway's secure checkout — never in this app."}
        {value === "cod" && "No online payment now. Your order will be marked as Cash on Delivery."}
      </div>
    </section>
  );
}