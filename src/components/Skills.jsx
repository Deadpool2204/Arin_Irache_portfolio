import React from 'react';
import { skillCategories } from '../data/portfolioData';
import { Code2, Brain, Globe, Database } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

export default function Skills() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Brain': return <Brain size={20} />;
      case 'Globe': return <Globe size={20} />;
      case 'Database': return <Database size={20} />;
      default: return <Code2 size={20} />;
    }
  };

  const cardSurfaceClasses = [
    'surface-peach',
    'surface-mint',
    'surface-yellow',
    'surface-mustard',
  ];

  return (
    <section
      id="skills"
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-canvas)',
        borderBottom: '1px solid var(--color-hairline)',
      }}
    >
      <div className="container">
        {/* Section Headline */}
        <div className="reveal-slide-left" style={{ marginBottom: 'var(--spacing-xxl)' }}>
          <div className="caption" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '8px' }}>
            Technical Architecture & Stack
          </div>
          <h2 className="display-md" style={{ marginBottom: 'var(--spacing-md)' }}>
            Skills & Technology Capabilities
          </h2>
          <p className="body-md" style={{ maxWidth: '680px', fontSize: '1rem' }}>
            Multi-layered technical proficiency across Machine Learning frameworks, REST microservices, databases, and modern frontend tools.
          </p>
        </div>

        {/* Multi-Card Demo Grid with Staggered Zoom Reveal */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--spacing-lg)',
          }}
        >
          {skillCategories.map((cat, idx) => {
            const surfaceClass = cardSurfaceClasses[idx % cardSurfaceClasses.length];
            return (
              <div key={idx} className={`reveal-zoom delay-${((idx % 4) + 1) * 100}`}>
                <Tilt3DCard
                  className={`demo-grid-card ${surfaceClass}`}
                  style={{
                    padding: 'var(--spacing-xl)',
                    borderRadius: 'var(--rounded-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '280px',
                    height: '100%',
                  }}
                >
                  <div>
                    {/* Category Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: 'var(--rounded-full)',
                          backgroundColor: 'rgba(24, 29, 38, 0.1)',
                          color: 'var(--color-ink)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {getIcon(cat.icon)}
                      </div>
                      <h3 className="title-md" style={{ fontWeight: 500, color: 'var(--color-ink)' }}>
                        {cat.category}
                      </h3>
                    </div>

                    {/* Skill Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <span className="body-md" style={{ fontWeight: 500, color: 'var(--color-ink)' }}>
                              {skill.name}
                            </span>
                            <span className="caption" style={{ fontWeight: 600, color: 'var(--color-ink)' }}>
                              {skill.status}
                            </span>
                          </div>

                          {/* Progress Meter Hairline Track */}
                          <div
                            style={{
                              width: '100%',
                              height: '6px',
                              backgroundColor: 'rgba(24, 29, 38, 0.1)',
                              borderRadius: 'var(--rounded-pill)',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                width: `${skill.level}%`,
                                height: '100%',
                                backgroundColor: 'var(--color-ink)',
                                borderRadius: 'var(--rounded-pill)',
                                transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="caption" style={{ marginTop: 'var(--spacing-lg)', color: 'rgba(24, 29, 38, 0.65)' }}>
                    Production ready & benchmarked
                  </div>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
