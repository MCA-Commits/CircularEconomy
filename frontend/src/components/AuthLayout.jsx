import { Link } from "react-router-dom";

export function AuthLayout({ eyebrow, title, description, children }) {
  return (
    <main className="auth-layout">
      <section className="auth-story" aria-label="About ReCircle">
        <p className="auth-story-kicker">GOOD THINGS DESERVE ANOTHER LIFE</p>
        <h1>
          Make room for <em>what’s next.</em>
        </h1>
        <p className="auth-story-copy">
          Find a new favorite. Pass along a good one. Keep thoughtful living in
          motion.
        </p>
        <div className="auth-story-note">
          <span aria-hidden="true">✳</span> A little less waste. A lot more
          possibility.
        </div>
        <span className="auth-leaf auth-leaf-one" aria-hidden="true" />
        <span className="auth-leaf auth-leaf-two" aria-hidden="true" />
      </section>
      <section className="auth-card" aria-label="Account access">
        <div className="auth-heading">
          <p className="auth-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        {children}
        <p className="auth-footnote">
          By continuing, you agree to make a little more room for good.
        </p>
        <Link className="auth-back-link" to="/">
          ← Back to the marketplace
        </Link>
      </section>
    </main>
  );
}
