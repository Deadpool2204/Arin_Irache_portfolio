import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Tilt3DCard from './Tilt3DCard';

export default function Hero({ onToast }) {
  return (
    <section
      id="home"
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-canvas)',
        paddingTop: 'calc(64px + var(--spacing-section))',
        paddingBottom: 'var(--spacing-section)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--spacing-xxl)',
            alignItems: 'center',
          }}
        >
          {/* Hero Left Column: Slide In Left Reveal */}
          <div className="reveal-slide-left">
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: 'var(--rounded-pill)',
                backgroundColor: 'var(--color-surface-soft)',
                border: '1px solid var(--color-hairline)',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: 'var(--color-ink)',
                marginBottom: 'var(--spacing-lg)',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#006400',
                }}
              />
              <span>{personalInfo.availabilityStatus}</span>
            </div>

            {/* Headline Display LG */}
            <h1
              className="display-lg"
              style={{
                marginBottom: 'var(--spacing-lg)',
                color: 'var(--color-ink)',
                letterSpacing: '-0.02em',
              }}
            >
              Building intelligent ML systems and scalable web solutions.
            </h1>

            {/* Sub-headline Body MD */}
            <p
              className="title-lg"
              style={{
                fontSize: '1.2rem',
                color: 'var(--color-body)',
                marginBottom: 'var(--spacing-xl)',
                fontWeight: 400,
                lineHeight: 1.45,
              }}
            >
              I'm <strong style={{ fontWeight: 600, color: 'var(--color-ink)' }}>{personalInfo.name}</strong>, a B.Tech Computer Science graduate specializing in Python machine learning models, FastAPI REST services, and responsive web platforms.
            </p>

            {/* Signature Button Pair */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 'var(--spacing-md)',
                marginBottom: 'var(--spacing-xxl)',
              }}
            >
              <a href="#projects" className="button-primary magnetic-hover">
                <span>Explore Projects (12)</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Arin_Irache_Resume.pdf"
                onClick={() => onToast && onToast('Downloading Resume PDF...')}
                className="button-secondary magnetic-hover"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Developer Channels Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-lg)',
                paddingTop: 'var(--spacing-lg)',
                borderTop: '1px solid var(--color-hairline)',
              }}
            >
              <span className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Profiles
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-ink)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>

                <span style={{ color: 'var(--color-border-strong)' }}>·</span>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-link)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Hero Right Column: 3D Perspective Reveal */}
          <div className="reveal-3d delay-200" style={{ position: 'relative' }}>
            <Tilt3DCard
              className="feature-card-tabbed"
              style={{
                backgroundColor: 'var(--color-surface-dark)',
                color: '#ffffff',
                padding: 'var(--spacing-xl)',
                borderRadius: 'var(--rounded-lg)',
                boxShadow: '0 20px 48px rgba(24, 29, 38, 0.25)',
              }}
            >
              {/* Terminal Code Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 'var(--spacing-lg)',
                  paddingBottom: 'var(--spacing-md)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Terminal size={18} style={{ color: 'var(--color-signature-mint)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#a8d8c4' }}>
                    arin_stack.py
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
                </div>
              </div>

              {/* Code Snippet Display */}
              <pre
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.825rem',
                  lineHeight: '1.6',
                  color: '#e0e2e6',
                  marginBottom: 'var(--spacing-xl)',
                  overflowX: 'auto',
                }}
              >
                <code>
                  <span style={{ color: '#fcab79' }}>class</span> Engineer:<br />
                  &nbsp;&nbsp;name = <span style={{ color: '#a8d8c4' }}>"Arin Sadanand Irache"</span><br />
                  &nbsp;&nbsp;degree = <span style={{ color: '#a8d8c4' }}>"B.Tech Computer Science"</span><br />
                  &nbsp;&nbsp;cgpa = <span style={{ color: '#f4d35e' }}>8.5</span><br />
                  &nbsp;&nbsp;focus = [<span style={{ color: '#a8d8c4' }}>"Machine Learning"</span>, <span style={{ color: '#a8d8c4' }}>"Web APIs"</span>]<br />
                  &nbsp;&nbsp;status = <span style={{ color: '#a8d8c4' }}>"Ready for high-impact roles"</span>
                </code>
              </pre>

              {/* Metrics Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 'var(--spacing-md)',
                  paddingTop: 'var(--spacing-md)',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--color-signature-cream)' }}>
                    8.5 / 10
                  </div>
                  <div className="caption" style={{ color: '#9297a0' }}>B.Tech CGPA</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--color-signature-mint)' }}>
                    12 Repos
                  </div>
                  <div className="caption" style={{ color: '#9297a0' }}>Open Source</div>
                </div>
              </div>
            </Tilt3DCard>

            {/* Floating Organic Badges */}
            <div
              className="animate-float"
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                backgroundColor: 'var(--color-signature-coral)',
                color: '#ffffff',
                padding: '10px 16px',
                borderRadius: 'var(--rounded-md)',
                fontSize: '0.85rem',
                fontWeight: 500,
                boxShadow: '0 10px 24px rgba(170, 45, 0, 0.3)',
                display: 'none',
              }}
              id="hero-badge-1"
            >
              Scikit-Learn ML
            </div>

            <div
              className="animate-float-reverse"
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                backgroundColor: 'var(--color-signature-cream)',
                color: 'var(--color-ink)',
                padding: '10px 16px',
                borderRadius: 'var(--rounded-md)',
                fontSize: '0.85rem',
                fontWeight: 500,
                boxShadow: '0 10px 24px rgba(0, 0, 0, 0.1)',
                display: 'none',
              }}
              id="hero-badge-2"
            >
              FastAPI & React
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          #hero-badge-1 { display: block !important; }
          #hero-badge-2 { display: block !important; }
        }
      `}</style>
    </section>
  );
}
