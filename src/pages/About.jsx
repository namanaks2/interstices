import { siteInfo, aboutContent, stats } from '../data/siteData';
import ScrollReveal from '../components/ScrollReveal';
import StatCounter from '../components/StatCounter';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/images/about-studio.png" alt="Yoga studio" />
        </div>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>About Me</h1>
          <p>Teacher · Guide · Student of Life</p>
        </div>
      </section>

      {/* ===== ABOUT FULL ===== */}
      <section className="about-full">
        <div className="container">
          {/* Philosophy Block */}
          <ScrollReveal>
            <div className="about-philosophy-block">
              <blockquote>{aboutContent.philosophy}</blockquote>
            </div>
          </ScrollReveal>

          {/* Bio Grid */}
          <div className="about-grid">
            <ScrollReveal>
              <div className="about-image-wrap">
                <img
                  src="/images/hero-portrait-new.png"
                  alt={siteInfo.instructor}
                  style={{ height: '560px' }}
                />
                <div className="about-image-accent" />
              </div>
            </ScrollReveal>

            <div className="about-content">
              <ScrollReveal>
                <span className="section-label">My Story</span>
              </ScrollReveal>
              <ScrollReveal delay={1}>
                <h2 className="section-title">
                  Where Stillness
                  <br />
                  Meets Movement
                </h2>
              </ScrollReveal>
              {aboutContent.bio.map((paragraph, i) => (
                <ScrollReveal key={i} delay={2}>
                  <p className="about-text">{paragraph}</p>
                </ScrollReveal>
              ))}

              <ScrollReveal delay={3}>
                <div className="about-stats">
                  {stats.map((stat) => (
                    <StatCounter
                      key={stat.label}
                      number={stat.number}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Certifications */}
          <div style={{ marginTop: 'var(--space-3xl)' }}>
            <ScrollReveal>
              <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
                <span className="section-label section-label-center">
                  Certifications
                </span>
                <h2 className="section-title">Training &amp; Credentials</h2>
              </div>
            </ScrollReveal>

            <div className="certifications-grid">
              {aboutContent.certifications.map((cert, i) => (
                <ScrollReveal key={i} delay={i < 4 ? i : 3}>
                  <div className="cert-card">
                    <div className="cert-icon">✓</div>
                    <span>{cert}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-strip">
        <div className="container">
          <ScrollReveal>
            <h2>Let&apos;s Practice Together</h2>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <p>
              Explore upcoming workshops and classes, or reach out for a private
              session.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/workshops" className="btn btn-primary">
                View Workshops
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Me
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
