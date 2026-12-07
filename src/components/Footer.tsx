import { useState, type FormEvent } from 'react';
import iconArrowSubscribe from '../assets/icon-arrow-subscribe.svg';
import { BrandLogo } from './BrandLogo';
import { FOOTER_COLUMNS } from '../data/catalog';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <div className="footer-newsletter">
          <div>
            <h2 className="footer-newsletter-title archivo">
              Lot drops, in your inbox.
            </h2>
          </div>

          <div>
            <form className="footer-email-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="footer-email-input archivo"
                placeholder="Your email address"
                aria-label="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
              />
              <button type="submit" className="footer-subscribe-btn archivo">
                <span>Subscribe</span>
                <img
                  alt=""
                  className="footer-subscribe-icon"
                  src={iconArrowSubscribe}
                />
              </button>
            </form>
            {subscribed && (
              <p className="footer-status-msg archivo">
                Subscribed for lot release notifications.
              </p>
            )}
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo variant="footer" />
            <p className="footer-shipping-note archivo">
              Shipping across Canada by Canada Post Xpresspost
            </p>
          </div>

          <div className="footer-link-columns archivo">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="footer-link-col">
                <p className="footer-col-heading">{col.heading}</p>
                {col.links.map((link) => (
                  <a key={link.label} className="footer-col-link" href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="footer-wordmark archivo">yourbrand.com</p>

        <div className="footer-bottom-bar archivo">
          <p>
            &copy; 2026 yourbrand. For laboratory research use only. Not for human
            or veterinary use.
          </p>
          <a href="mailto:support@yourbrand.com">support@yourbrand.com</a>
        </div>
      </div>
    </footer>
  );
}
