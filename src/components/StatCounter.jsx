import { useEffect, useRef } from 'react';

export default function StatCounter({ number, suffix = '', label }) {
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          animateCounter(el, number, suffix);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [number, suffix]);

  return (
    <div className="stat-item">
      <span className="stat-number" ref={ref}>0</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function animateCounter(element, target, suffix) {
  const duration = 1800;
  const startTime = performance.now();

  const tick = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const hasDecimal = target.toString().includes('.');
    const current = hasDecimal
      ? (eased * target).toFixed(1)
      : Math.round(eased * target);

    element.textContent =
      current >= 1000 && !hasDecimal
        ? current.toLocaleString() + suffix
        : current + suffix;

    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}
