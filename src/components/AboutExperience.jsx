import React, { useState } from 'react';
import { personalInfo, educationList, experienceList, certificationsList } from '../data/portfolioData';
import { ExternalLink, MapPin, ChevronRight, ArrowRight } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

export default function AboutExperience() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="about"
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-canvas)',
        borderTop: '1px solid var(--color-hairline)',
        borderBottom: '1px solid var(--color-hairline)',
      }}
    >
      <div className="container">
        {/* Section Headline */}
        <div className="reveal-slide-left" style={{ marginBottom: 'var(--spacing-xxl)' }}>
          <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '8px' }}>
            Profile & Background
          </div>
          <h2 className="display-md" style={{ marginBottom: 'var(--spacing-md)' }}>
            About Arin Sadanand Irache & Career Journey
          </h2>
          <p className="body-md" style={{ maxWidth: '680px', fontSize: '1rem' }}>
            A sober, engineering-first approach to building ML pipelines, RESTful backend microservices, and responsive user interfaces.
          </p>
        </div>

        {/* Brand Voltage Signature Surface Card: Coral Card (3D Perspective Scroll Reveal) */}
        <div className="reveal-3d">
          <Tilt3DCard
            className="signature-coral-card"
            style={{ marginBottom: 'var(--spacing-section)' }}
          >
            <div style={{ maxWidth: '780px' }}>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  backgroundColor: 'rgba(255, 255, 255, 0.18)',
                  padding: '4px 12px',
                  borderRadius: 'var(--rounded-pill)',
                  display: 'inline-block',
                  marginBottom: 'var(--spacing-lg)',
                }}
              >
                Signature Engineering Vision
              </span>

              <h3 className="display-md" style={{ color: '#ffffff', marginBottom: 'var(--spacing-lg)' }}>
                "Production software speed powered by intelligent data pipelines."
              </h3>

              <p className="body-md" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: 'var(--spacing-xl)' }}>
                {personalInfo.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
                <a href="#contact" className="button-secondary-on-dark magnetic-hover">
                  <span>Get in Touch</span>
                  <ArrowRight size={16} />
                </a>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '0.9rem',
                    paddingLeft: 'var(--spacing-md)',
                  }}
                >
                  <MapPin size={16} />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Tabbed Feature Card: Experience & Education */}
        <div id="experience" className="reveal-zoom" style={{ marginBottom: 'var(--spacing-section)' }}>
          <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
            Career & Academic Track
          </div>
          <h3 className="title-lg" style={{ marginBottom: 'var(--spacing-xl)', fontWeight: 500 }}>
            Internship Experience & Educational Background
          </h3>

          <div className="feature-card-tabbed" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--spacing-xl)' }}>
            {/* Left Rail */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              <div className="caption" style={{ marginBottom: 'var(--spacing-xs)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Select Role / Degree
              </div>

              {experienceList.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    borderRadius: 'var(--rounded-md)',
                    backgroundColor: activeTab === idx ? 'var(--color-canvas)' : 'transparent',
                    border: activeTab === idx ? '1px solid var(--color-hairline)' : '1px solid transparent',
                    color: 'var(--color-ink)',
                    textAlign: 'left',
                    fontWeight: activeTab === idx ? 500 : 400,
                    transition: 'var(--transition-fast)',
                    boxShadow: activeTab === idx ? 'var(--shadow-rest)' : 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.95rem' }}>{exp.company}</div>
                    <div className="caption" style={{ fontSize: '0.8rem' }}>{exp.role}</div>
                  </div>
                  <ChevronRight size={16} style={{ opacity: activeTab === idx ? 1 : 0.3 }} />
                </button>
              ))}

              <div className="caption" style={{ marginTop: 'var(--spacing-md)', marginBottom: 'var(--spacing-xs)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Academics
              </div>

              {educationList.map((edu, idx) => {
                const tabIdx = experienceList.length + idx;
                return (
                  <button
                    key={tabIdx}
                    onClick={() => setActiveTab(tabIdx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 18px',
                      borderRadius: 'var(--rounded-md)',
                      backgroundColor: activeTab === tabIdx ? 'var(--color-canvas)' : 'transparent',
                      border: activeTab === tabIdx ? '1px solid var(--color-hairline)' : '1px solid transparent',
                      color: 'var(--color-ink)',
                      textAlign: 'left',
                      fontWeight: activeTab === tabIdx ? 500 : 400,
                      transition: 'var(--transition-fast)',
                      boxShadow: activeTab === tabIdx ? 'var(--shadow-rest)' : 'none',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.95rem' }}>{edu.degree}</div>
                      <div className="caption" style={{ fontSize: '0.8rem' }}>{edu.score}</div>
                    </div>
                    <ChevronRight size={16} style={{ opacity: activeTab === tabIdx ? 1 : 0.3 }} />
                  </button>
                );
              })}
            </div>

            {/* Right Pane */}
            <div style={{ backgroundColor: 'var(--color-canvas)', padding: 'var(--spacing-xl)', borderRadius: 'var(--rounded-md)', border: '1px solid var(--color-hairline)' }}>
              {activeTab < experienceList.length ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--spacing-md)' }}>
                    <div>
                      <h4 className="title-md" style={{ fontWeight: 500 }}>{experienceList[activeTab].role}</h4>
                      <p style={{ color: 'var(--color-link)', fontWeight: 500 }}>{experienceList[activeTab].company}</p>
                    </div>
                    <div className="caption" style={{ backgroundColor: 'var(--color-surface-soft)', padding: '4px 12px', borderRadius: 'var(--rounded-pill)', border: '1px solid var(--color-hairline)' }}>
                      {experienceList[activeTab].period} · {experienceList[activeTab].location}
                    </div>
                  </div>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', paddingLeft: '1.2rem', marginBottom: 'var(--spacing-xl)' }}>
                    {experienceList[activeTab].bullets.map((b, bIdx) => (
                      <li key={bIdx} className="body-md" style={{ lineHeight: '1.6' }}>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {experienceList[activeTab].tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="caption"
                        style={{
                          backgroundColor: 'var(--color-surface-soft)',
                          border: '1px solid var(--color-hairline)',
                          padding: '4px 10px',
                          borderRadius: 'var(--rounded-sm)',
                          color: 'var(--color-ink)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                (() => {
                  const eduObj = educationList[activeTab - experienceList.length];
                  return (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--spacing-md)' }}>
                        <div>
                          <h4 className="title-md" style={{ fontWeight: 500 }}>{eduObj.degree}</h4>
                          <p style={{ color: 'var(--color-ink)', fontWeight: 500 }}>{eduObj.institution}</p>
                        </div>
                        <div className="caption" style={{ backgroundColor: 'var(--color-signature-cream)', padding: '4px 12px', borderRadius: 'var(--rounded-pill)', color: 'var(--color-ink)' }}>
                          {eduObj.score}
                        </div>
                      </div>

                      <p className="body-md" style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem', lineHeight: '1.6' }}>
                        {eduObj.details}
                      </p>

                      <div className="caption" style={{ color: 'var(--color-muted)' }}>
                        Duration: {eduObj.period}
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        </div>

        {/* Cream Callout Cards with Staggered Zoom Reveal */}
        <div>
          <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
            Verified Credentials
          </div>
          <h3 className="title-lg" style={{ marginBottom: 'var(--spacing-xl)', fontWeight: 500 }}>
            NPTEL & Infosys Certifications
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--spacing-lg)' }}>
            {certificationsList.map((cert, cIdx) => (
              <div key={cIdx} className={`reveal-zoom delay-${(cIdx + 1) * 100}`}>
                <Tilt3DCard
                  className="cream-callout-card"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xs)' }}>
                      <span className="caption" style={{ textTransform: 'uppercase', fontWeight: 600, color: 'var(--color-signature-coral)' }}>
                        {cert.issuer}
                      </span>
                      <span className="caption" style={{ color: 'var(--color-muted)' }}>{cert.period}</span>
                    </div>

                    <h4 className="title-sm" style={{ marginBottom: 'var(--spacing-xs)', color: 'var(--color-ink)' }}>
                      {cert.title}
                    </h4>

                    <p className="body-md" style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-body)' }}>
                      {cert.description}
                    </p>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'var(--color-link)',
                    }}
                  >
                    <span>View Verified Certificate</span>
                    <ExternalLink size={14} />
                  </a>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
