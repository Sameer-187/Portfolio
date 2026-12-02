import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons';

const RESUME_PDF_PATH = '/Sameer_Kassim_Resume.pdf';
const RESUME_FILENAME = 'Sameer_Kassim_Resume.pdf';

// Resolves src/assets/profile.(png|jpg|jpeg|webp) automatically once provided without breaking build
const profileModules = import.meta.glob(
  '../assets/profile.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
);
const PROFILE_IMAGE = Object.values(profileModules)[0] || null;

export default function Hero() {
  const heroRef = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const parallaxEl = parallaxRef.current;
    if (!heroEl || !parallaxEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const translateX = currentX * 12;
      const translateY = currentY * 9;
      const rotateY = currentX * 3;
      const rotateX = -currentY * 2.5;

      parallaxEl.style.setProperty('--px', `${translateX.toFixed(2)}px`);
      parallaxEl.style.setProperty('--py', `${translateY.toFixed(2)}px`);
      parallaxEl.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      parallaxEl.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    const onPointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      scheduleTick();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero"
      tabIndex={-1}
      aria-label="Introduction"
    >
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">
            B.E. Computer Science &amp; Engineering (AI &amp; ML)
          </p>

          <h1 className="hero-name">Sameer S</h1>

          <p className="hero-statement">
            Building ideas into meaningful digital experiences.
          </p>

          <p className="hero-bio">
            Second-year engineering student at Sri Sairam Engineering College,
            crafting clean software across web development, artificial
            intelligence, and cloud foundations.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowUpRightIcon />
            </a>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILENAME}
              className="btn btn-secondary"
            >
              <DownloadIcon />
              Download Resume
            </a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a
              href="https://www.linkedin.com/in/sameer-kassim-175995384/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <span className="hero-social-divider" aria-hidden="true" />
            <a
              href="https://github.com/Sameer-187"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-stage">
            <div className="hero-portrait-aura" aria-hidden="true" />
            <div className="hero-portrait-shadow" aria-hidden="true" />
            <div ref={parallaxRef} className="hero-portrait-parallax">
              <div className="hero-portrait-float">
                <div className="hero-portrait-figure">
                  {PROFILE_IMAGE ? (
                    <img
                      src={PROFILE_IMAGE}
                      alt="Sameer S"
                      width="1139"
                      height="1381"
                      fetchPriority="high"
                      decoding="async"
                      className="hero-portrait-img"
                    />
                  ) : (
                    <div
                      className="hero-portrait-placeholder"
                      role="img"
                      aria-label="Profile portrait placeholder for Sameer S"
                    >
                      <span className="portrait-initials">SS</span>
                      <span className="portrait-hint">src/assets/profile.png</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className="hero-portrait-tagline">One Sun. One Moon. One Sameer.</p>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="scroll-cue-line" />
        <span className="scroll-cue-label">Scroll through the dusk</span>
      </div>
    </section>
  );
}
