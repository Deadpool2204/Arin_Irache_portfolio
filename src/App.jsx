import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutExperience from './components/AboutExperience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import ScrollObserver from './components/ScrollObserver';
import ScrollSideNav from './components/ScrollSideNav';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Scroll Reveal Intersection Observer Manager */}
      <ScrollObserver />

      {/* Floating Section Navigation Side Rail */}
      <ScrollSideNav />

      {/* Ambient Particle Mesh Canvas Background */}
      <ParticleBackground />

      {/* Pinned Top Navigation Header */}
      <Navbar onToast={triggerToast} />

      {/* Main Content Sections */}
      <main style={{ flex: 1, zIndex: 1 }}>
        <Hero onToast={triggerToast} />
        <AboutExperience />
        <Skills />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Contact onToast={triggerToast} />
      </main>

      {/* Editorial Light Footer */}
      <Footer />

      {/* Deep-Dive Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Global Toast Alert Notification */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <CheckCircle2 size={18} style={{ color: '#39bf45' }} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
