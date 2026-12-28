import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorsData';

export default function Navbar({ onBookClick, onEstimateClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'Packages', href: '#packages' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process-steps' },
    { label: 'Contact', href: '#enquiry' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-pill" aria-label="Primary Navigation">
        <a href="#top" className="brand-mark">
          <span className="brand-name">{BUSINESS_INFO.name}</span>
          <span className="brand-sub">Pune · PCMC</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-pill-outline"
            onClick={onBookClick}
          >
            Book a Consultation
          </button>
          <button
            type="button"
            className="btn-pill-solid"
            onClick={onEstimateClick}
          >
            Get an Estimate
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                style={{ padding: '0.4rem 0' }}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn-pill-outline"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
            >
              Book a Consultation
            </button>
            <button
              type="button"
              className="btn-pill-solid"
              onClick={() => {
                setMobileOpen(false);
                onEstimateClick();
              }}
            >
              Get an Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
