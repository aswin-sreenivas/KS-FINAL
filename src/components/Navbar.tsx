/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Navigation Bar
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { COMPANY_INFO } from '../data/company';
import { AppRoute, PageRoute, getRoutePath } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { preloadPageComponent } from '../utils/pageLoader';

interface NavbarProps {
  currentPage: AppRoute;
  onNavigate: (page: PageRoute, hashSection?: string) => void;
  onOpenContactModal?: () => void;
}

const NAV_LINKS: ReadonlyArray<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenContactModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useDialogBehavior(isMobileMenuOpen, closeMobileMenu, drawerRef);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId: PageRoute) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
  };

  const isTransparent = !isScrolled && currentPage === 'home';

  return (
    <>
      <header className={`ks-navbar ${isTransparent ? 'ks-navbar--hero' : 'ks-navbar--solid'}`}>
        <div className="corporate-container ks-navbar-row">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="ks-brand-trigger"
            aria-label="K S Associates – Return to Homepage"
          >
            <Logo variant="light" size="md" showTagline={true} />
          </button>

          <nav aria-label="Primary Navigation" className="ks-nav-desktop">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={getRoutePath(link.id)}
                  onMouseEnter={() => {
                    void preloadPageComponent(link.id);
                  }}
                  onFocus={() => {
                    void preloadPageComponent(link.id);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`ks-nav-link ${isActive ? 'ks-nav-link--active' : ''}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="ks-mobile-controls">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="ks-icon-btn ks-icon-btn--gold"
              aria-label={`Call K S Associates on ${COMPANY_INFO.displayPhone}`}
              title={`Call ${COMPANY_INFO.displayPhone}`}
            >
              <Icon name="phone" className="ks-icon ks-icon--lg" />
            </a>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-nav-drawer' : undefined}
              className="ks-icon-btn"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            >
              <Icon name={isMobileMenuOpen ? 'x' : 'menu'} className="ks-icon ks-icon--lg" />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          className="ks-drawer-backdrop"
          onClick={closeMobileMenu}
        >
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="ks-drawer"
          >
            <div>
              <div className="ks-drawer__header">
                <Logo variant="light" size="sm" showTagline={false} />
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="ks-icon-btn"
                  aria-label="Close navigation"
                >
                  <Icon name="x" className="ks-icon ks-icon--lg" />
                </button>
              </div>

              <nav aria-label="Mobile Menu Links" className="ks-drawer__nav">
                {NAV_LINKS.map((link) => {
                  const isActive = currentPage === link.id;
                  return (
                    <a
                      key={link.id}
                      href={getRoutePath(link.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`ks-drawer__link ${isActive ? 'ks-drawer__link--active' : ''}`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="ks-drawer__footer">
              <p>
                <strong className="ks-drawer__office-label">Office Location:</strong>
                {`${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.landmark}`}
                <br />
                {`${COMPANY_INFO.address.city} – ${COMPANY_INFO.address.pincode}`}
              </p>

              <div className="ks-drawer__contacts">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="ks-drawer__contact-link ks-drawer__contact-link--phone"
                >
                  <Icon name="phone" className="ks-icon ks-icon--md" />
                  <span>
                    Call: <strong className="font-numeric">{COMPANY_INFO.displayPhone}</strong>
                  </span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    COMPANY_INFO.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ks-drawer__contact-link ks-drawer__contact-link--wa"
                >
                  <Icon name="message-square" className="ks-icon ks-icon--md" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  if (onOpenContactModal) {
                    onOpenContactModal();
                  } else {
                    handleNavClick('contact');
                  }
                }}
                className="ks-btn ks-btn--gold ks-btn--full"
              >
                Discuss Your Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
