import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section experience" aria-label="Work experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">Professional experience</p>
        </div>

        <div
          ref={ref}
          className={`experience-card fade-in${isVisible ? ' visible' : ''}`}
        >
          <span className="experience-badge">Internship</span>
          <h3 className="experience-company">Prolync Infotech</h3>
          <p className="experience-role">
            <span className="placeholder">Intern</span>
          </p>
          <p className="experience-dates">
            <span className="placeholder">27-11-2026</span> —{' '}
            <span className="placeholder">15-12-2026</span>
          </p>
          <div className="experience-details">
            <p>
              <span className="placeholder">
                I was given this wonderful oppurtunity. I wanted to use it to the full
                extent and learn stuff before i complete my internship.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
