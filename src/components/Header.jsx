import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#f0ecee] bg-white">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link className="flex shrink-0 items-center gap-2.5 mr-6" to="/">
            <img
              src="/images/logo2.png"
              alt="Synvaan Logo"
              style={{ height: '38px', width: 'auto', objectFit: 'contain' }}
            />
            <span
              style={{
                fontWeight: 800,
                fontSize: '20px',
                letterSpacing: '0.8px',
                background: 'linear-gradient(135deg, #af1469 0%, #e76b2c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              SYNVAAN
            </span>
          </Link>

          <div className="hidden xl:flex flex-1 items-center justify-center gap-7">
            <a className="relative py-1 text-sm font-medium transition-colors text-[#af1469]" href="#home">
              Home
              <span className="absolute -bottom-1.5 left-0 right-0 mx-auto h-0.5 w-7 rounded-full bg-[#af1469]" />
            </a>
            <a className="relative py-1 text-sm font-medium transition-colors text-[#3a3640] hover:text-[#af1469]" href="#about">
              About
            </a>
            <a className="relative py-1 text-sm font-medium transition-colors text-[#3a3640] hover:text-[#af1469]" href="#services">
              Services
            </a>
            <a className="relative py-1 text-sm font-medium transition-colors text-[#3a3640] hover:text-[#af1469]" href="#contact">
              Contact
            </a>
            <Link className="relative py-1 text-sm font-medium transition-colors text-[#3a3640] hover:text-[#af1469]" to="/privacy-policy">
              Privacy Policy
            </Link>
          </div>

          <div className="hidden xl:flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-full bg-[#f7eef2] px-3 py-1.5 text-sm font-medium text-[#2f2d35] transition hover:bg-[#f3e4ea]"
                aria-expanded="false"
                aria-haspopup="listbox"
                aria-label="Choose language"
              >
                EN
                <i className="fas fa-chevron-down text-[10px] text-[#8a8088] transition-transform" aria-hidden="true" />
              </button>
            </div>
            <a
              className="rounded-full bg-gradient-to-r from-[#af1469] to-[#e76b2c] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              href="#contact"
              style={{ background: 'linear-gradient(135deg, #af1469 0%, #e76b2c 100%)', color: 'white' }}
            >
              Get in Touch →
            </a>
          </div>

          <button
            className="xl:hidden p-2 rounded-[12px] text-bodyText hover:bg-base-200"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <i className={menuOpen ? 'fas fa-times text-xl' : 'fas fa-bars text-xl'} />
          </button>
        </div>

        {menuOpen && (
          <div id="marketing-mobile-menu" className="xl:hidden mt-4 flex flex-col gap-3 border-t border-[#f0ecee] pt-4">
            <a className="py-1.5 text-sm font-medium text-[#af1469]" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a className="py-1.5 text-sm font-medium text-[#3a3640]" href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a className="py-1.5 text-sm font-medium text-[#3a3640]" href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a className="py-1.5 text-sm font-medium text-[#3a3640]" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <Link className="py-1.5 text-sm font-medium text-[#3a3640]" to="/privacy-policy" onClick={() => setMenuOpen(false)}>Privacy Policy</Link>
            <a
              className="mt-2 inline-block text-center rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
              href="#contact"
              onClick={() => setMenuOpen(false)}
              style={{ background: 'linear-gradient(135deg, #af1469 0%, #e76b2c 100%)', color: 'white' }}
            >
              Get in Touch →
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
