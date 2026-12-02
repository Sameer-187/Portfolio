import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRightIcon, DocumentIcon, DownloadIcon } from './Icons';

const RESUME_PDF_PATH = '/Sameer_Kassim_Resume.pdf';
const RESUME_FILENAME = 'Sameer_Kassim_Resume.pdf';

export default function Resume() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="resume" className="section resume" tabIndex={-1} aria-label="Resume">
      <div className="container">
        <div className="section-intro">
          <p className="section-kicker">05 — Twilight Horizon</p>
          <h2 className="section-title">Resume</h2>
          <p className="section-lead">
            A concise overview of my academic background, technical skills, and
            project work.
          </p>
        </div>

        <div
          ref={ref}
          className={`resume-panel reveal${isVisible ? ' is-visible' : ''}`}
        >
          <div className="resume-panel-info">
            <div className="resume-badge-row">
              <span className="resume-doc-icon">
                <DocumentIcon />
              </span>
              <span className="resume-format">PDF Document</span>
            </div>
            <h3 className="resume-person">Sameer Kassim</h3>
            <p className="resume-summary">
              Explore my academic background, technical expertise, projects, and
              achievements in a recruiter-ready format.
            </p>
          </div>

          <div className="resume-actions">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILENAME}
              className="btn btn-primary"
              aria-label="Download resume as PDF"
            >
              <DownloadIcon />
              <span>Download Resume</span>
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              aria-label="View resume PDF in a new tab"
            >
              <span>View Resume</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
