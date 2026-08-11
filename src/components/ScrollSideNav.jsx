import React, { useState, useEffect } from 'react';

export default function ScrollSideNav() {
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', label: 'Overview' },
    { id: 'about', label: 'Vision' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Tech Stack' },
    { id: 'projects', label: 'Repositories' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      style={{
        position: 'fixed',
        right: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 900,
        display: 'none',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'flex-end',
      }}
      className="scroll-side-nav"
    >
      {sections.map((sec) => (
        <a
          key={sec.id}
          href={`#${sec.id}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            group: 'rail-node',
          }}
          title={sec.label}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 500,
              color: activeSection === sec.id ? 'var(--color-ink)' : 'var(--color-muted)',
              opacity: activeSection === sec.id ? 1 : 0,
              transition: 'var(--transition-fast)',
              backgroundColor: 'var(--color-canvas)',
              padding: '2px 8px',
              borderRadius: 'var(--rounded-sm)',
              border: '1px solid var(--color-hairline)',
              boxShadow: 'var(--shadow-rest)',
            }}
            className="rail-label"
          >
            {sec.label}
          </span>
          <span
            style={{
              width: activeSection === sec.id ? '10px' : '6px',
              height: activeSection === sec.id ? '10px' : '6px',
              borderRadius: '50%',
              backgroundColor: activeSection === sec.id ? 'var(--color-ink)' : 'var(--color-border-strong)',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: activeSection === sec.id ? '0 0 8px rgba(24, 29, 38, 0.4)' : 'none',
            }}
          />
        </a>
      ))}

      <style>{`
        @media (min-width: 1200px) {
          .scroll-side-nav { display: flex !important; }
        }
        .scroll-side-nav a:hover .rail-label {
          opacity: 1 !important;
        }
      `}</style>
    </aside>
  );
}
