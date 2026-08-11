import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Download, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ onToast }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#home', id: 'home' },
    { name: 'About & Vision', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills & Stack', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleResumeClick = () => {
    if (onToast) onToast('Downloading Arin Sadanand Irache Resume PDF...');
  };

  return (
    <>
      {/* Scroll Progress Hairline Indicator */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />

      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: '64px',
          backgroundColor: '#ffffff',
          borderBottom: isScrolled ? '1px solid var(--color-hairline)' : '1px solid transparent',
          boxShadow: isScrolled ? '0 2px 10px rgba(24, 29, 38, 0.04)' : 'none',
          transition: 'var(--transition-fast)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Editorial Wordmark Brand */}
          <a
            href="#home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 500,
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              color: 'var(--color-ink)',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                minWidth: '8px',
                borderRadius: '50%',
                backgroundColor: '#006400',
                display: 'inline-block',
                boxShadow: '0 0 8px rgba(0, 100, 0, 0.4)',
              }}
            />
            <span style={{ fontWeight: 600 }}>Arin Sadanand Irache</span>
            <span
              className="caption"
              style={{
                fontSize: '0.75rem',
                backgroundColor: 'var(--color-surface-soft)',
                padding: '2px 8px',
                borderRadius: 'var(--rounded-pill)',
                border: '1px solid var(--color-hairline)',
                display: 'none',
              }}
              id="status-badge"
            >
              ML & Full-Stack
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: 'clamp(1rem, 2vw, 1.75rem)',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                style={{
                  fontSize: 'clamp(0.85rem, 1vw, 0.9rem)',
                  fontWeight: activeSection === link.id ? 500 : 400,
                  color: activeSection === link.id ? 'var(--color-ink)' : 'var(--color-muted)',
                  position: 'relative',
                  padding: '0.25rem 0',
                  transition: 'var(--transition-fast)',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.name}
                {activeSection === link.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      backgroundColor: 'var(--color-ink)',
                      borderRadius: '2px',
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action CTA Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <a
              href={personalInfo.resumePath}
              download="Arin_Irache_Resume.pdf"
              onClick={handleResumeClick}
              className="button-secondary"
              style={{
                padding: '6px 14px',
                fontSize: '0.85rem',
                height: '36px',
                whiteSpace: 'nowrap',
              }}
              id="nav-resume-btn"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="button-primary desktop-cta"
              style={{
                padding: '6px 16px',
                fontSize: '0.85rem',
                height: '36px',
                whiteSpace: 'nowrap',
                display: 'none',
              }}
            >
              <span>Get in touch</span>
              <ArrowRight size={14} />
            </a>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="button-icon-circular mobile-toggle"
              aria-label="Toggle Navigation Menu"
              style={{ width: '36px', height: '36px', minWidth: '36px', minHeight: '36px' }}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#ffffff',
              zIndex: 999,
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              overflowY: 'auto',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '1.15rem',
                  fontWeight: activeSection === link.id ? 600 : 400,
                  color: 'var(--color-ink)',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid var(--color-hairline)',
                }}
              >
                {link.name}
              </a>
            ))}

            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="button-primary"
                style={{ width: '100%', padding: '12px' }}
              >
                <span>Get in touch</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        )}

        <style>{`
          @media (min-width: 960px) {
            .desktop-nav { display: flex !important; }
            .desktop-cta { display: inline-flex !important; }
            .mobile-toggle { display: none !important; }
            #status-badge { display: inline-block !important; }
          }
          @media (max-width: 360px) {
            #nav-resume-btn span { display: none !important; }
            #nav-resume-btn { padding: 6px 10px !important; }
          }
        `}</style>
      </header>
    </>
  );
}
