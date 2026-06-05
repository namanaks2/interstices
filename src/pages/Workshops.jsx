import { useState } from 'react';
import { workshops } from '../data/siteData';
import ScrollReveal from '../components/ScrollReveal';
import WorkshopCard from '../components/WorkshopCard';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'workshop', label: 'Workshops' },
  { key: 'class', label: 'Regular Classes' },
  { key: 'retreat', label: 'Retreats' },
];

export default function Workshops() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? workshops
      : workshops.filter((w) => w.category === activeFilter);

  return (
    <>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/images/workshop-group.png" alt="Yoga workshop" />
        </div>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Workshops &amp; Classes</h1>
          <p>Find the practice that moves you</p>
        </div>
      </section>

      {/* ===== WORKSHOPS LISTING ===== */}
      <section className="workshops-section">
        <div className="container">
          <div className="workshops-header">
            <ScrollReveal>
              <span className="section-label section-label-center">
                Our Offerings
              </span>
            </ScrollReveal>
            <ScrollReveal delay={1}>
              <h2 className="section-title">Deepen Your Practice</h2>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                From gentle morning flows to intensive weekend retreats and
                ongoing regular classes — find the experience that resonates with
                where you are on your journey.
              </p>
            </ScrollReveal>
          </div>

          {/* Filter Tabs */}
          <ScrollReveal>
            <div className="filter-tabs">
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`filter-tab${activeFilter === f.key ? ' active' : ''}`}
                  onClick={() => setActiveFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <div className="workshops-grid">
            {filtered.map((ws, i) => (
              <ScrollReveal key={ws.id} delay={Math.min(i, 2)}>
                <WorkshopCard workshop={ws} />
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-xl) 0', color: 'var(--clr-text-muted)' }}>
              <p>No offerings found in this category. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
