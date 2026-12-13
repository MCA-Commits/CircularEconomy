import { useState } from "react";
import { MapPin } from "lucide-react";

const empty = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

export default function BillingForm({ value, onChange, errors }) {
  const update = (key) => (event) => onChange({ ...value, [key]: event.target.value });

  return (
    <section className="panel">
      <div className="section-heading">
        <span className="step-number">01</span>
        <div><span className="eyebrow">DELIVERY DETAILS</span><h2>Billing address</h2></div>
      </div>
      <div className="form-grid">
        <label className="field full">
          Full name
          <input value={value.fullName} onChange={update("fullName")} placeholder="e.g. Aadhya Kumar" autoComplete="name" />
          {errors.fullName && <small className="field-error">{errors.fullName}</small>}
        </label>
        <label className="field">
          Email address
          <input type="email" value={value.email} onChange={update("email")} placeholder="you@example.com" autoComplete="email" />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label className="field">
          Phone number
          <input inputMode="numeric" maxLength="10" value={value.phone} onChange={update("phone")} placeholder="10-digit mobile number" autoComplete="tel" />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>
        <label className="field full">
          Street address
          <input value={value.address} onChange={update("address")} placeholder="House / flat no., street, area" autoComplete="street-address" />
          {errors.address && <small className="field-error">{errors.address}</small>}
        </label>
        <label className="field">
          City
          <input value={value.city} onChange={update("city")} placeholder="City" autoComplete="address-level2" />
          {errors.city && <small className="field-error">{errors.city}</small>}
        </label>
        <label className="field">
          State
          <input value={value.state} onChange={update("state")} placeholder="State" autoComplete="address-level1" />
          {errors.state && <small className="field-error">{errors.state}</small>}
        </label>
        <label className="field">
          PIN code
          <input inputMode="numeric" maxLength="6" value={value.pincode} onChange={update("pincode")} placeholder="6-digit PIN code" autoComplete="postal-code" />
          {errors.pincode && <small className="field-error">{errors.pincode}</small>}
        </label>
      </div>
    </section>
  );
}

export { empty };