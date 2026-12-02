import { useScrollReveal } from '../hooks/useScrollReveal';
import Education from './Education';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="experience"
      className="section journey"
      tabIndex={-1}
      aria-label="Experience and Education"
    >
      <div className="container">
        <div className="section-intro">
          <p className="section-kicker">04 — Dusk to Twilight</p>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-lead">
            Where I am learning, contributing, and growing along the way.
          </p>
        </div>

        <div
          ref={ref}
          className={`timeline reveal${isVisible ? ' is-visible' : ''}`}
        >
          <div className="timeline-item">
            <div className="timeline-node timeline-node--sunset" aria-hidden="true" />
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="timeline-tag">Internship</span>
                <span className="timeline-period">27-11-2026 — 15-12-2026</span>
              </div>
              <h3 className="timeline-title">Prolync Infotech</h3>
              <p className="timeline-org">Intern</p>
              <p className="timeline-notes">
                I was given this wonderful opportunity and wanted to use it to
                the full extent—learning practical workflows and building real
                skills before completing my internship.
              </p>
            </div>
          </div>

          <Education />
        </div>
      </div>
    </section>
  );
}
