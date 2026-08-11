import React, { useState, useMemo } from 'react';
import { projectsList } from '../data/portfolioData';
import { Search, ArrowUpRight, Info, ArrowRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import Tilt3DCard from './Tilt3DCard';

export default function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Repositories (12)' },
    { id: 'healthcare', label: 'Healthcare AI' },
    { id: 'vision', label: 'AgriTech & Vision' },
    { id: 'web', label: 'Web & Analytics' },
    { id: 'voice', label: 'Voice & AI' },
  ];

  const filteredProjects = useMemo(() => {
    return projectsList.filter((proj) => {
      const matchesCategory =
        selectedCategory === 'all' || proj.categoryKey === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.shortDesc.toLowerCase().includes(q) ||
        proj.techStack.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const flagshipProject = projectsList.find((p) => p.id === 'heart-disease') || projectsList[0];

  return (
    <section
      id="projects"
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
            Open Source Repositories & Systems
          </div>
          <h2 className="display-md" style={{ marginBottom: 'var(--spacing-md)' }}>
            Featured Software & Machine Learning Projects
          </h2>
          <p className="body-md" style={{ maxWidth: '680px', fontSize: '1rem' }}>
            Portfolio of 12 production-oriented repositories spanning medical diagnostic AI, real-time computer vision, voice control assistants, and full-stack web platforms.
          </p>
        </div>

        {/* Flagship Signature Forest Card (3D Perspective Scroll Reveal) */}
        {selectedCategory === 'all' && !searchQuery && (
          <div className="reveal-3d">
            <Tilt3DCard
              className="signature-forest-card"
              style={{ marginBottom: 'var(--spacing-section)' }}
            >
              <div style={{ maxWidth: '820px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'var(--spacing-md)' }}>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: 'rgba(255, 255, 255, 0.18)',
                      padding: '4px 12px',
                      borderRadius: 'var(--rounded-pill)',
                      color: '#ffffff',
                    }}
                  >
                    Flagship ML System
                  </span>
                  <span className="caption" style={{ color: 'var(--color-signature-mint)' }}>
                    {flagshipProject.badge}
                  </span>
                </div>

                <h3 className="display-md" style={{ color: '#ffffff', marginBottom: 'var(--spacing-md)' }}>
                  {flagshipProject.title}
                </h3>

                <p className="body-md" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: 'var(--spacing-xl)' }}>
                  {flagshipProject.shortDesc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                  <button
                    onClick={() => onSelectProject(flagshipProject)}
                    className="button-secondary-on-dark magnetic-hover"
                  >
                    <span>Explore Technical Architecture</span>
                    <ArrowRight size={16} />
                  </button>

                  <a
                    href={flagshipProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      paddingLeft: 'var(--spacing-md)',
                    }}
                  >
                    <GithubIcon size={18} />
                    <span>View Repository</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        )}

        {/* Filter Controls & Search Box */}
        <div
          className="reveal-zoom"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--spacing-lg)',
            marginBottom: 'var(--spacing-xl)',
          }}
        >
          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 'var(--rounded-pill)',
                  fontSize: '0.875rem',
                  fontWeight: selectedCategory === cat.id ? 500 : 400,
                  backgroundColor: selectedCategory === cat.id ? 'var(--color-ink)' : 'var(--color-canvas)',
                  color: selectedCategory === cat.id ? 'var(--color-on-primary)' : 'var(--color-ink)',
                  border: selectedCategory === cat.id ? '1px solid var(--color-ink)' : '1px solid var(--color-hairline)',
                  transition: 'var(--transition-fast)',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-muted)',
              }}
            />
            <input
              type="text"
              className="text-input"
              placeholder="Search stack (e.g. Scikit-learn, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
          </div>
        </div>

        {/* Repositories Counter */}
        <div className="caption" style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'right' }}>
          Showing {filteredProjects.length} of {projectsList.length} repositories
        </div>

        {/* Demo-Grid Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 'var(--spacing-lg)',
          }}
        >
          {filteredProjects.map((project, pIdx) => {
            const revealClass = pIdx % 2 === 0 ? 'reveal-slide-left' : 'reveal-slide-right';
            return (
              <div key={project.id} className={`${revealClass} delay-${((pIdx % 3) + 1) * 100}`}>
                <Tilt3DCard
                  className="demo-grid-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 'var(--spacing-xl)',
                    minHeight: pIdx % 2 === 0 ? '340px' : '300px',
                    height: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                      <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--color-link)', fontWeight: 600 }}>
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="caption" style={{ backgroundColor: 'var(--color-surface-soft)', padding: '2px 8px', borderRadius: 'var(--rounded-pill)', border: '1px solid var(--color-hairline)' }}>
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="title-md" style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
                      {project.title}
                    </h3>

                    <p className="body-md" style={{ marginBottom: 'var(--spacing-lg)', lineHeight: '1.5' }}>
                      {project.shortDesc}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: 'var(--spacing-lg)' }}>
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="caption"
                          style={{
                            backgroundColor: 'var(--color-surface-soft)',
                            border: '1px solid var(--color-hairline)',
                            padding: '2px 8px',
                            borderRadius: 'var(--rounded-sm)',
                            fontSize: '0.78rem',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 'var(--spacing-md)',
                      borderTop: '1px solid var(--color-hairline)',
                    }}
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'var(--color-ink)',
                      }}
                    >
                      <GithubIcon size={16} />
                      <span>GitHub</span>
                      <ArrowUpRight size={14} />
                    </a>

                    <button
                      onClick={() => onSelectProject(project)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'var(--color-link)',
                      }}
                    >
                      <Info size={14} />
                      <span>Deep-Dive</span>
                    </button>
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
