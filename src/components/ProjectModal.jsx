import React from 'react';
import { X, ExternalLink, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(24, 29, 38, 0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '85vh',
          overflowY: 'auto',
          backgroundColor: 'var(--color-canvas)',
          borderRadius: 'var(--rounded-lg)',
          boxShadow: '0 20px 48px rgba(24, 29, 38, 0.3)',
          padding: 'var(--spacing-xxl)',
          position: 'relative',
          border: '1px solid var(--color-hairline)',
          animation: 'slideUp 0.3s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Circular Close Button (DESIGN.md button-icon-circular) */}
        <button
          onClick={onClose}
          className="button-icon-circular"
          style={{
            position: 'absolute',
            top: 'var(--spacing-lg)',
            right: 'var(--spacing-lg)',
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Category & Badge Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-sm)' }}>
          <span className="caption" style={{ color: 'var(--color-link)', fontWeight: 600, textTransform: 'uppercase' }}>
            {project.category}
          </span>
          {project.badge && (
            <span className="caption" style={{ backgroundColor: 'var(--color-signature-cream)', padding: '2px 8px', borderRadius: 'var(--rounded-pill)', color: 'var(--color-ink)' }}>
              {project.badge}
            </span>
          )}
        </div>

        {/* Modal Headline & Repo Name */}
        <h2 className="display-md" style={{ marginBottom: 'var(--spacing-xs)', paddingRight: '40px', fontWeight: 500 }}>
          {project.title}
        </h2>
        <div className="caption" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)', marginBottom: 'var(--spacing-lg)' }}>
          repository: {project.repoName}
        </div>

        {/* Overview Description */}
        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
          <h4 className="title-sm" style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
            Technical Architecture & Purpose
          </h4>
          <p className="body-md" style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
            {project.fullDesc}
          </p>
        </div>

        {/* Highlights List */}
        {project.highlights && project.highlights.length > 0 && (
          <div style={{ marginBottom: 'var(--spacing-xl)' }}>
            <h4 className="title-sm" style={{ marginBottom: 'var(--spacing-sm)', fontWeight: 500 }}>
              Key Technical Features
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              {project.highlights.map((h, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--color-link)', flexShrink: 0, marginTop: '2px' }} />
                  <span className="body-md">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
          <h4 className="title-sm" style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
            Technologies & Libraries
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="caption"
                style={{
                  backgroundColor: 'var(--color-surface-soft)',
                  border: '1px solid var(--color-hairline)',
                  padding: '4px 10px',
                  borderRadius: 'var(--rounded-sm)',
                  color: 'var(--color-ink)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Signature Action Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--spacing-md)',
            paddingTop: 'var(--spacing-lg)',
            borderTop: '1px solid var(--color-hairline)',
          }}
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary magnetic-hover"
            style={{ padding: '12px 20px', fontSize: '0.875rem' }}
          >
            <GithubIcon size={16} />
            <span>Open GitHub Repository</span>
            <ArrowUpRight size={14} />
          </a>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary magnetic-hover"
              style={{ padding: '12px 20px', fontSize: '0.875rem' }}
            >
              <ExternalLink size={16} />
              <span>Live Application Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
