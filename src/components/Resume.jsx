import { useScrollReveal } from '../hooks/useScrollReveal';

const RESUME_PDF_PATH = './Sameer_Kassim_Resume.pdf';
const RESUME_FILENAME = 'Sameer_Kassim_Resume.pdf';

export default function Resume() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="resume" className="section resume" aria-label="Resume">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Resume</h2>
          <p className="section-subtitle">
            A snapshot of my academic journey, technical skills, and experience.
          </p>
        </div>

        <div
          ref={ref}
          className={`resume-card fade-in${isVisible ? ' visible' : ''}`}
        >
          <div className="resume-card-header">
            <div className="resume-icon-wrap" aria-hidden="true">
              <svg
                className="resume-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="14" y2="17" />
              </svg>
            </div>
            <span className="resume-file-badge">PDF</span>
          </div>

          <h3 className="resume-name">Sameer Kassim</h3>
          <p className="resume-description">
            Explore my academic background, technical expertise, projects, and
            achievements.
          </p>

          <div className="resume-actions">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILENAME}
              className="btn btn-primary"
              aria-label="Download resume as PDF"
            >
              Download Resume ↓
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              aria-label="View resume PDF in a new tab"
            >
              View Resume ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
