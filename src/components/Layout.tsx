import { useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { PARTNER_LINK, PRIMARY_NAV, SITE_CONTACT } from '../data/siteData';
import { QuoteModal } from './QuoteModal';

interface LayoutProps {
  children: ReactNode;
  ctaPhone?: string;
  ctaHref?: string;
  defaultFromCity?: string;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Layout({
  children,
  ctaPhone = SITE_CONTACT.jioPhone,
  ctaHref = SITE_CONTACT.jioHref,
  defaultFromCity = '',
}: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="top-bar">
        <div className="container top-bar__inner">
          <div className="top-bar__links">
            <a
              href={SITE_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar__link top-bar__link--whatsapp"
            >
              <img
                src="/images/what.png"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <span>WhatsApp Us</span>
            </a>
            <a href={SITE_CONTACT.jioHref} className="top-bar__link">
              <img
                src="/images/phone.png"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
              />
              <span>Jio: {SITE_CONTACT.jioPhone}</span>
            </a>
            <a href={SITE_CONTACT.airtelHref} className="top-bar__link">
              <img
                src="/images/phone.png"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
              />
              <span>Airtel: {SITE_CONTACT.airtelPhone}</span>
            </a>
          </div>
          <div className="top-bar__links">
            <a href={`mailto:${SITE_CONTACT.email}`} className="top-bar__link">
              <Mail size={16} aria-hidden="true" />
              <span>{SITE_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link
            to="/"
            className="brand-link"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/images/sheetal_logo.png"
              alt="FatShe Business Directory Logo"
              width={1254}
              height={660}
              className="brand-link__logo"
            />
            <span className="brand-link__text">
              <span className="brand-link__name">{SITE_CONTACT.brandName}</span>
              <span className="brand-link__tag">Business Listing Directory</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <nav
            id="primary-navigation"
            aria-label="Primary"
            className={`primary-nav ${menuOpen ? 'primary-nav--open' : ''}`}
          >
            <ul className="primary-nav__list">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className="primary-nav__link"
                    aria-current={location.pathname === item.to ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href={PARTNER_LINK.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-nav__link"
                >
                  <span>Hyderabad Partner</span>
                  <ExternalLink size={14} style={{ marginInlineStart: '0.3rem' }} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <section className="cta-banner" aria-labelledby="cta-banner-heading">
        <div className="container cta-banner__inner">
          <div>
            <h2 id="cta-banner-heading" className="cta-banner__title">
              To Place Your Advertisement on FatShe™
            </h2>
            <p className="cta-banner__text">
              Feature your packers &amp; movers brand in our Top 5 city listings and reach high-intent customers.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a href={ctaHref} className="btn btn--primary">
              <Phone size={18} aria-hidden="true" />
              Call: {ctaPhone}
            </a>
            <Link to="/advertise-with-us" className="btn btn--whatsapp">
              Advertise With Us
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h2>{SITE_CONTACT.brandName} Business Directory</h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
                Online business listing directory connecting households and offices with trusted packers and movers across Bangalore, Delhi NCR, Mumbai, and pan-India routes.
              </p>
            </div>

            <div>
              <h3>Directory Pages</h3>
              <ul className="footer-list">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <a href={PARTNER_LINK.to} target="_blank" rel="noopener noreferrer">
                    {PARTNER_LINK.label}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Contact Us</h3>
              <ul className="footer-list">
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <MapPin size={16} style={{ flexShrink: 0, marginTop: '0.25rem' }} aria-hidden="true" />
                  <span>{SITE_CONTACT.address}</span>
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Phone size={16} aria-hidden="true" />
                  <a href={SITE_CONTACT.jioHref}>{SITE_CONTACT.jioPhone}</a>
                  <span aria-hidden="true">·</span>
                  <a href={SITE_CONTACT.airtelHref}>{SITE_CONTACT.airtelPhone}</a>
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Office Timings</h3>
              <ul className="footer-list">
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Clock size={16} aria-hidden="true" />
                  <span>{SITE_CONTACT.timings}</span>
                </li>
                <li>{SITE_CONTACT.sundayStatus}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {CURRENT_YEAR} {SITE_CONTACT.brandName} ({SITE_CONTACT.domain}). All rights reserved.
            </span>
            <span>SEO-friendly, accessible React frontend</span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className="floating-quote-btn"
        onClick={() => setQuoteOpen(true)}
      >
        <MessageCircle size={18} aria-hidden="true" />
        Get Free Quote
      </button>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultFrom={defaultFromCity}
      />
    </>
  );
}
