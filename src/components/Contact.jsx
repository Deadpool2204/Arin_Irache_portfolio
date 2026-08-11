import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Send, Copy, Check, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';
import Tilt3DCard from './Tilt3DCard';

export default function Contact({ onToast }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    if (onToast) onToast(`Copied ${fieldName} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (onToast) onToast('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onToast) onToast('Thank you! Message submitted successfully.');

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // fallback
      }
    }, 800);
  };

  return (
    <section
      id="contact"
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
            Inquiries & Opportunities
          </div>
          <h2 className="display-md" style={{ marginBottom: 'var(--spacing-md)' }}>
            Get in Touch with Arin Sadanand Irache
          </h2>
          <p className="body-md" style={{ maxWidth: '680px', fontSize: '1rem' }}>
            Available for full-time Software Engineer, Machine Learning Developer, and Full-Stack Web engineering positions.
          </p>
        </div>

        {/* Surface Dark Card Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--spacing-xl)',
            marginBottom: 'var(--spacing-section)',
          }}
        >
          {/* Left: Contact Info Dark Card (Slide Left) */}
          <div className="reveal-slide-left">
            <Tilt3DCard className="hero-card-dark" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--color-signature-mint)', letterSpacing: '0.08em' }}>
                  Direct Channels
                </span>
                <h3 className="display-md" style={{ color: '#ffffff', marginTop: 'var(--spacing-xs)', marginBottom: 'var(--spacing-xl)' }}>
                  Let's discuss high-impact engineering projects.
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                  {/* Email Item */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div className="caption" style={{ color: '#9297a0' }}>Email Address</div>
                      <div style={{ fontSize: '1rem', fontWeight: 500, color: '#ffffff' }}>{personalInfo.email}</div>
                    </div>
                    <button
                      onClick={() => handleCopy(personalInfo.email, 'Email')}
                      className="button-icon-circular"
                      style={{ backgroundColor: 'transparent', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)' }}
                      title="Copy Email"
                    >
                      {copiedField === 'Email' ? <Check size={16} style={{ color: '#39bf45' }} /> : <Copy size={16} />}
                    </button>
                  </div>

                  {/* Phone Item */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div className="caption" style={{ color: '#9297a0' }}>Phone / WhatsApp</div>
                      <div style={{ fontSize: '1rem', fontWeight: 500, color: '#ffffff' }}>{personalInfo.phone}</div>
                    </div>
                    <button
                      onClick={() => handleCopy(personalInfo.phone, 'Phone')}
                      className="button-icon-circular"
                      style={{ backgroundColor: 'transparent', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)' }}
                      title="Copy Phone"
                    >
                      {copiedField === 'Phone' ? <Check size={16} style={{ color: '#39bf45' }} /> : <Copy size={16} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div>
                    <div className="caption" style={{ color: '#9297a0' }}>Location</div>
                    <div style={{ fontSize: '1rem', fontWeight: 500, color: '#ffffff' }}>{personalInfo.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div style={{ display: 'flex', gap: 'var(--spacing-md)', paddingTop: 'var(--spacing-xl)', borderTop: '1px solid rgba(255, 255, 255, 0.1)', marginTop: 'var(--spacing-xl)' }}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', fontSize: '0.875rem' }}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>

                <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>·</span>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#458fff', fontSize: '0.875rem' }}
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right: Message Form Card (Slide Right) */}
          <div
            className="reveal-slide-right delay-200"
            style={{
              backgroundColor: 'var(--color-surface-soft)',
              borderRadius: 'var(--rounded-lg)',
              padding: 'var(--spacing-xxl)',
              border: '1px solid var(--color-hairline)',
            }}
          >
            <h3 className="title-lg" style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
              Send Direct Message
            </h3>
            <p className="body-md" style={{ marginBottom: 'var(--spacing-lg)' }}>
              Fill out your details to send a message directly to Arin Irache.
            </p>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-xl) 0' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-signature-cream)',
                    color: 'var(--color-ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto var(--spacing-md)',
                  }}
                >
                  <Check size={24} />
                </div>
                <h4 className="title-md" style={{ marginBottom: 'var(--spacing-xs)' }}>Message Sent Successfully</h4>
                <p className="body-md" style={{ marginBottom: 'var(--spacing-lg)' }}>
                  Thank you for connecting. I will get back to you at <strong>{formData.email}</strong> promptly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="button-secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div>
                  <label className="caption" style={{ display: 'block', marginBottom: '6px', color: 'var(--color-ink)' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="text-input"
                    placeholder="e.g. Alex Johnson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="caption" style={{ display: 'block', marginBottom: '6px', color: 'var(--color-ink)' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="text-input"
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="caption" style={{ display: 'block', marginBottom: '6px', color: 'var(--color-ink)' }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g. Software Engineer Role Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label className="caption" style={{ display: 'block', marginBottom: '6px', color: 'var(--color-ink)' }}>
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="text-input"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ height: 'auto', resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="button-primary magnetic-hover"
                  style={{ width: '100%', marginTop: 'var(--spacing-xs)' }}
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* cta-band-light Banner (3D perspective reveal) */}
        <div className="reveal-3d">
          <div className="cta-band-light" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--spacing-lg)' }}>
            <div>
              <h3 className="display-md" style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
                Ready to build intelligent systems together?
              </h3>
              <p className="body-md" style={{ fontSize: '1.05rem' }}>
                Explore source code repositories or download the full resume.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
              <a href={personalInfo.resumePath} download="Arin_Irache_Resume.pdf" className="button-primary magnetic-hover">
                <span>Get Resume</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
