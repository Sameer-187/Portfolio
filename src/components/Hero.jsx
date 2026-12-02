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
  return (
    <section id="hero" className="hero" tabIndex={-1} aria-label="Introduction">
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
          <div className="hero-portrait-aura" aria-hidden="true" />
          <div className="hero-portrait-frame">
            {PROFILE_IMAGE ? (
              <img
                src={PROFILE_IMAGE}
                alt="Sameer S"
                width="320"
                height="320"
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

      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="scroll-cue-line" />
        <span className="scroll-cue-label">Scroll through the dusk</span>
      </div>
    </section>
  );
}
