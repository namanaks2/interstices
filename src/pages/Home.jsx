import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteInfo, workshops, aboutContent, stats } from '../data/siteData';
import ScrollReveal from '../components/ScrollReveal';
import StatCounter from '../components/StatCounter';
import WorkshopCard from '../components/WorkshopCard';


export default function Home() {
  const heroContentRef = useRef(null);

  // Parallax effect on hero
  useEffect(() => {
    if (window.matchMedia('(min-width: 768px)').matches) {
      const handleScroll = () => {
        const scroll = window.scrollY;
        const el = heroContentRef.current;
        if (el && scroll < window.innerHeight) {
          el.style.transform = `translateY(${scroll * 0.25}px)`;
          el.style.opacity = 1 - scroll / (window.innerHeight * 0.85);
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);



  const featured = workshops.slice(0, 3);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero-video-wrap">
          <img
            src="/images/home-hero.jpg"
            alt="Interstices Hero Background"
            className="hero-poster"
          />
        </div>
        <div className="hero-overlay" />

        <div className="hero-content" ref={heroContentRef}>
          <p className="hero-tagline">{siteInfo.tagline}</p>
          <h1>
            Move with
            <br />
            Intention
          </h1>
          <p className="hero-desc">{siteInfo.heroDescription}</p>
          <div className="hero-cta-group">
            <Link to="/workshops" className="btn btn-primary">
              Explore Workshops
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>

        {/* <div className="hero-scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div> */}
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section className="philosophy">
        <div className="container">
          <ScrollReveal>
            <p className="philosophy-text">
              &ldquo;Movement is not just about physical strength — it is about{' '}
              <em>what you learn along the way</em>. Every breath is a chance
              to begin again.&rdquo;
            </p>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <div className="philosophy-divider" />
          </ScrollReveal>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="about-section" id="about-preview">
        <div className="container">
          <div className="about-grid">
            <ScrollReveal>
              <div className="about-image-wrap">
                <img
                  src="/images/hero-portrait-new.png"
                  alt={`${siteInfo.instructor} practicing yoga`}
                />
                <div className="about-image-accent" />
              </div>
            </ScrollReveal>

            <div className="about-content">
              <ScrollReveal>
                <span className="section-label">
                  About Me
                </span>
              </ScrollReveal>
              <ScrollReveal delay={1}>
                <h2 className="section-title">
                  A Journey Rooted
                  <br />
                  in Stillness
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={2}>
                <p className="about-text">{aboutContent.bio[0]}</p>
                <p className="about-text">{aboutContent.bio[1]}</p>
              </ScrollReveal>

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

              <ScrollReveal delay={3}>
                <div style={{ marginTop: 'var(--space-lg)' }}>
                  <Link to="/about" className="btn btn-outline-dark">
                    Learn More
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED WORKSHOPS ===== */}
      <section className="workshops-section" id="workshops-preview">
        <div className="container">
          <div className="workshops-header">
            <ScrollReveal>
              <span className="section-label section-label-center">
                Upcoming
              </span>
            </ScrollReveal>
            <ScrollReveal delay={1}>
              <h2 className="section-title">Workshops &amp; Classes</h2>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                From gentle morning flows to intensive weekend retreats — find
                the experience that resonates with where you are on your journey.
              </p>
            </ScrollReveal>
          </div>

          <div className="workshops-grid">
            {featured.map((ws, i) => (
              <ScrollReveal key={ws.id} delay={i}>
                <WorkshopCard workshop={ws} />
              </ScrollReveal>
            ))}
          </div>

          <div className="view-all-wrap">
            <ScrollReveal>
              <Link to="/workshops" className="view-all-link">
                View All Workshops &amp; Classes
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>



      {/* ===== CTA STRIP ===== */}
      <section className="cta-strip">
        <div className="container">
          <ScrollReveal>
            <h2>Ready to Begin?</h2>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <p>
              Join a community of mindful movers. Your first class is just a
              message away.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
