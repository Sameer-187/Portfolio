import { useEffect, useRef } from 'react';
import '../styles/sunset.css';

// Deterministic star coordinates across upper sky (0-62% height) so there is zero layout shift or randomness on re-render
const STARS = [
  { x: 7, y: 9, r: 1.1, o: 0.7 },
  { x: 14, y: 22, r: 0.9, o: 0.45 },
  { x: 21, y: 12, r: 1.4, o: 0.85 },
  { x: 28, y: 31, r: 0.85, o: 0.4 },
  { x: 35, y: 16, r: 1.2, o: 0.65 },
  { x: 42, y: 7, r: 1.0, o: 0.55 },
  { x: 48, y: 26, r: 1.3, o: 0.75 },
  { x: 54, y: 14, r: 0.85, o: 0.45 },
  { x: 61, y: 34, r: 1.1, o: 0.6 },
  { x: 67, y: 10, r: 1.45, o: 0.9 },
  { x: 73, y: 24, r: 0.9, o: 0.5 },
  { x: 79, y: 15, r: 1.2, o: 0.7 },
  { x: 85, y: 29, r: 0.95, o: 0.5 },
  { x: 91, y: 11, r: 1.35, o: 0.8 },
  { x: 95, y: 23, r: 0.85, o: 0.45 },
  { x: 11, y: 41, r: 0.9, o: 0.4 },
  { x: 18, y: 49, r: 1.15, o: 0.55 },
  { x: 31, y: 44, r: 0.85, o: 0.38 },
  { x: 45, y: 39, r: 1.0, o: 0.5 },
  { x: 58, y: 47, r: 1.25, o: 0.6 },
  { x: 69, y: 42, r: 0.9, o: 0.42 },
  { x: 82, y: 46, r: 1.1, o: 0.55 },
  { x: 92, y: 38, r: 0.85, o: 0.4 },
  { x: 24, y: 56, r: 0.85, o: 0.35 },
  { x: 52, y: 55, r: 0.95, o: 0.4 },
  { x: 76, y: 53, r: 1.0, o: 0.45 },
  { x: 88, y: 57, r: 0.8, o: 0.35 },
  { x: 5, y: 28, r: 1.0, o: 0.5 },
];

export default function SunsetBackdrop() {
  const backdropRef = useRef(null);

  useEffect(() => {
    const el = backdropRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsNativeScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    // Native CSS Scroll-Driven Animations handle the entire timeline on the compositor thread
    if (prefersReduced || supportsNativeScrollTimeline) {
      return;
    }

    // Fallback for browsers without full scroll-driven animation support
    el.classList.add('sunset-js-fallback');
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.setProperty('--p', progress.toFixed(4));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={backdropRef} className="sunset-backdrop" aria-hidden="true">
      {/* Stage 4: Night Base Layer */}
      <div className="sky-layer sky-night" />

      {/* Subtle Starfield emerging in Twilight & Night */}
      <svg
        className="sunset-stars"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {STARS.map((star, idx) => (
          <circle
            key={idx}
            cx={star.x}
            cy={star.y}
            r={star.r * 0.14}
            fill="#FFF3E6"
            opacity={star.o}
          />
        ))}
      </svg>

      {/* Stage 3: Twilight Layer */}
      <div className="sky-layer sky-twilight" />

      {/* Stage 2: Sunset Layer */}
      <div className="sky-layer sky-sunset" />

      {/* Stage 1: Golden Hour Layer */}
      <div className="sky-layer sky-golden" />

      {/* Readability atmospheric vignette on the text side */}
      <div className="sky-vignette" />

      {/* THE ONE PERSISTENT SUN — shared across the entire scroll journey */}
      <div className="sunset-sun-track">
        <div className="sunset-sun">
          <div className="sunset-sun-halo" />
          <div className="sunset-sun-disc">
            <div className="sunset-sun-ember" />
          </div>
        </div>
      </div>

      {/* Warm Horizon Atmospheric Glow */}
      <div className="sunset-horizon-glow" />

      {/* Minimalist Layered Horizon Silhouette (sits in front of setting sun) */}
      <div className="sunset-horizon">
        <svg
          className="horizon-ridge-far"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <path d="M0,150 C210,95 390,175 640,128 C890,82 1140,155 1440,104 L1440,240 L0,240 Z" />
        </svg>
        <svg
          className="horizon-ridge-near"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <path d="M0,132 C280,164 490,94 780,136 C1030,172 1240,114 1440,142 L1440,200 L0,200 Z" />
        </svg>
      </div>
    </div>
  );
}
