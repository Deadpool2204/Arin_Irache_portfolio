import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-canvas)',
        borderTop: '1px solid var(--color-hairline)',
        padding: 'var(--spacing-xxl) 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--spacing-lg)',
            paddingBottom: 'var(--spacing-xl)',
            borderBottom: '1px solid var(--color-hairline)',
          }}
        >
          {/* Brand */}
          <div>
            <a
              href="#home"
              style={{
                fontSize: '1.125rem',
                fontWeight: 500,
                color: 'var(--color-ink)',
                textDecoration: 'none',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              Arin Sadanand Irache
            </a>
            <p className="caption" style={{ color: 'var(--color-muted)' }}>
              Machine Learning Engineer & Full-Stack Developer · Kolhapur, India
            </p>
          </div>

          {/* Social Channels & Scroll to top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="button-icon-circular"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="button-icon-circular"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="button-icon-circular"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>

            <button
              onClick={scrollToTop}
              className="button-icon-circular"
              title="Back to top"
              style={{ backgroundColor: 'var(--color-surface-soft)' }}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--spacing-md)',
            paddingTop: 'var(--spacing-lg)',
          }}
        >
          <div className="caption" style={{ color: 'var(--color-muted)' }}>
            © {new Date().getFullYear()} Arin Sadanand Irache. All rights reserved.
          </div>
          <div className="caption" style={{ color: 'var(--color-muted)' }}>
            Built with React 19, Vite & Airtable Editorial Design System
          </div>
        </div>
      </div>
    </footer>
  );
}
