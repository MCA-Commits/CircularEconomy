import { useMemo, useState } from "react";
import { Leaf, ShieldCheck, ArrowRight, Recycle, LockKeyhole, AlertCircle } from "lucide-react";
import { initialItems, money } from "../data";
import OrderSummary from "../components/OrderSummary";
import BillingForm, { empty } from "../components/BillingForm";
import PaymentOptions from "../components/PaymentOptions";
import Confirmation from "../components/Confirmation";
import "../payment.css";

function validateBilling(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(form.phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!form.address.trim()) errors.address = "Street address is required.";
  if (!form.city.trim()) errors.city = "City is required.";
  if (!form.state.trim()) errors.state = "State is required.";
  if (!/^\d{6}$/.test(form.pincode)) errors.pincode = "Enter a valid 6-digit PIN code.";
  return errors;
}

export default function Payment() {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ecopay-cart"));
      return Array.isArray(saved) && saved.length ? saved : initialItems;
    } catch { return initialItems; }
  });
  const [billing, setBilling] = useState(empty);
  const [payment, setPayment] = useState("upi");
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const delivery = subtotal >= 2500 ? 0 : 79;
  const total = subtotal + delivery;

  const placeOrder = (simulateFailure = false) => {
    const nextErrors = validateBilling(billing);
    setErrors(nextErrors);
    setNotice("");
    if (items.length === 0) {
      setNotice("Your cart is empty. Add an item before checkout.");
      return;
    }
    if (Object.keys(nextErrors).length) {
      setNotice("Please fix the highlighted billing details.");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      if (simulateFailure && payment !== "cod") {
        setNotice("Demo payment failed. No money was charged. Please try again.");
        return;
      }
      const newOrder = {
        id: `ECO-${Date.now().toString().slice(-8)}`,
        items,
        billing,
        paymentMethod: payment,
        paymentStatus: payment === "cod" ? "PENDING_COD" : "DEMO_SUCCESS_NOT_PAID",
        total,
        createdAt: new Date().toISOString(),
      };
      setOrder(newOrder);
      localStorage.setItem("ecopay-last-order", JSON.stringify(newOrder));
      // Demo-only cart clearing. In production, clear only after backend confirmation.
      localStorage.removeItem("ecopay-cart");
      setItems([]);
    }, 650);
  };

  if (order) return <><Header /><Confirmation order={order} onBack={() => { setOrder(null); setBilling(empty); setPayment("upi"); setItems(initialItems); }} /></>;

  return (
    <div className="app-shell">
      <Header />
      <main className="page-wrap">
        <section className="welcome-row">
          <div>
            <div className="breadcrumb">Marketplace <span>/</span> Checkout</div>
            <span className="eyebrow green-eyebrow">ONE LAST STEP</span>
            <h1>Make your purchase <em>meaningful.</em></h1>
            <p className="welcome-copy">A thoughtful checkout for things that deserve a second life.</p>
          </div>
          <div className="checkout-progress"><span className="progress-active">1</span><span className="progress-line" /><span>2</span><span className="progress-line" /><span>3</span><small>Cart&nbsp;&nbsp; Checkout&nbsp;&nbsp; Done</small></div>
        </section>

        <div className="demo-banner"><AlertCircle size={17} /><span><strong>Frontend demo mode:</strong> payments are simulated. No real transaction or database record is created.</span></div>

        <div className="checkout-layout">
          <div className="checkout-main">
            <BillingForm value={billing} onChange={setBilling} errors={errors} />
            <PaymentOptions value={payment} onChange={setPayment} />
            {notice && <div className="notice"><AlertCircle size={17} />{notice}</div>}
            <div className="security-strip"><ShieldCheck size={19} /><span><strong>Your details stay protected.</strong> Real card data should be handled by a PCI-compliant hosted gateway, not this frontend.</span></div>
          </div>

          <div className="checkout-side">
            <OrderSummary items={items} delivery={delivery} total={total} />
            <button className="pay-button" onClick={() => placeOrder(false)} disabled={busy}>
              {busy ? "Processing demo..." : payment === "cod" ? "Place COD order" : `Continue · ${money(total)}`}
              {!busy && <ArrowRight size={18} />}
            </button>
            {payment !== "cod" && <button className="failure-button" onClick={() => placeOrder(true)} disabled={busy}>Test payment failure state</button>}
            <p className="terms-copy"><LockKeyhole size={13} /> By continuing, you agree to our terms and privacy policy.</p>
          </div>
        </div>
        <footer className="footer"><span><Leaf size={15} /> EcoPay</span><span>Shop consciously. Keep things in circulation.</span></footer>
      </main>
    </div>
  );
}

function Header() {
  return <header className="topbar">
    <a className="brand" href="#" aria-label="EcoPay home"><span className="brand-mark"><Recycle size={22} /></span><span>eco<span>pay</span><small>THE CONSCIOUS CHECKOUT</small></span></a>
    <div className="topbar-right"><span><ShieldCheck size={16} /> Secure checkout</span><span className="topbar-divider" /> <span className="help-link">Need help?</span></div>
  </header>;
}