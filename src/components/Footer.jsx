import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(90deg, #af1469 0%, #e76b2c 100%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.45)',
        padding: '75px 0 28px',
        color: 'white',
      }}
    >
      <div style={{ width: 'min(1180px, calc(100% - 48px))', marginInline: 'auto' }}>
        <div className="hn-footer-grid">
          <div className="hn-footer-brand">
            <Link to="/">
              <img
                alt="Synvaan Logo"
                loading="lazy"
                width="140"
                height="36"
                decoding="async"
                style={{ height: '36px', width: 'auto', objectFit: 'contain' }}
                src="/images/logo1.png"
              />
            </Link>
            <p>
              Synvaan — Turning vision into value. We fuse vision with execution to turn bold ideas
              into meaningful, value-driven outcomes across technology, strategy, and finance.
            </p>
            <div style={{ marginTop: '20px', fontSize: '13px', lineHeight: 1.8 }}>
              <p>
                <a href="tel:+918180885474" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>
                  +91 81808 85474
                </a>
              </p>
              <p>
                <a href="mailto:contact@synvaan.com" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>
                  contact@synvaan.com
                </a>
              </p>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '12px', marginTop: '6px' }}>
                Undri City Centre, 3rd Floor, Office no 302A, Cabin No 1, Undri, Pune 411060
              </p>
            </div>
            <div style={{ display: 'flex', gap: '14px', marginTop: '20px' }}>
              <a href="https://www.tiktok.com/@zaharasoftware" target="_blank" rel="noreferrer" aria-label="TikTok" style={{ color: 'rgba(255,255,255,0.82)', fontSize: '18px' }}><i className="fab fa-tiktok" /></a>
              <a href="https://www.facebook.com/zaharasoftware" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ color: 'rgba(255,255,255,0.82)', fontSize: '18px' }}><i className="fab fa-facebook-f" /></a>
              <a href="https://www.linkedin.com/company/zaharasoftware" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ color: 'rgba(255,255,255,0.82)', fontSize: '18px' }}><i className="fab fa-linkedin-in" /></a>
              <a href="https://www.instagram.com/zaharasoftware" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ color: 'rgba(255,255,255,0.82)', fontSize: '18px' }}><i className="fab fa-instagram" /></a>
            </div>
          </div>

          <div>
            <h3 className="hn-footer-heading">Platform</h3>
            <a className="hn-footer-link" href="#services">HR software</a>
            <a className="hn-footer-link" href="#expenses">Staff expenses</a>
            <a className="hn-footer-link" href="#services">Expense reimbursement</a>
            <a className="hn-footer-link" href="#accounts-payable">Accounts payable</a>
          </div>

          <div>
            <h3 className="hn-footer-heading">Company</h3>
            <a className="hn-footer-link" href="#about">About us</a>
            <a className="hn-footer-link" href="#team">Our Team</a>
            <a className="hn-footer-link" href="#contact">Contact</a>
          </div>

          <div>
            <h3 className="hn-footer-heading">Get started</h3>
            <a className="hn-footer-link" href="mailto:contact@synvaan.com">Book a demo</a>
            <a className="hn-footer-link" href="#faq">FAQ</a>
          </div>
        </div>

        <div className="hn-footer-bottom">
          <span>© 2026 Synvaan</span>
          <div>
            <Link to="/privacy-policy" className="hn-footer-legal-link">Privacy</Link>
            <Link to="/privacy-policy" className="hn-footer-legal-link">Terms</Link>
            <Link to="/privacy-policy" className="hn-footer-legal-link">Cookies</Link>
          </div>
        </div>
      </div>

      <style>{`
        .hn-footer-grid {
          display: grid;
          grid-template-columns: 1.8fr repeat(3, 1fr);
          gap: 60px;
        }
        .hn-footer-brand p {
          max-width: 330px;
          margin-top: 24px;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.7;
          font-size: 13px;
        }
        .hn-footer-heading {
          margin-bottom: 20px;
          color: white !important;
          font-size: 14px !important;
          font-weight: 700 !important;
          letter-spacing: 0 !important;
        }
        .hn-footer-link {
          display: block;
          margin-top: 13px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 13px;
          text-decoration: none;
        }
        .hn-footer-link:hover {
          color: white;
        }
        .hn-footer-bottom {
          display: flex;
          margin-top: 65px;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255, 255, 255, 0.28);
          padding-top: 26px;
          color: rgba(255, 255, 255, 0.68);
          font-size: 11px;
        }
        .hn-footer-bottom div {
          display: flex;
          gap: 25px;
        }
        .hn-footer-legal-link {
          color: rgba(255, 255, 255, 0.68);
          text-decoration: none;
        }
        .hn-footer-legal-link:hover {
          color: white;
        }
        @media (max-width: 900px) {
          .hn-footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr;
          }
          .hn-footer-brand {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 620px) {
          .hn-footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 42px 30px;
          }
          .hn-footer-bottom {
            align-items: flex-start;
            gap: 20px;
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
