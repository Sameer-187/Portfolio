import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Education() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section" aria-label="Education">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic journey</p>
        </div>

        <div
          ref={ref}
          className={`education-card fade-in${isVisible ? ' visible' : ''}`}
        >
          <div className="education-icon" aria-hidden="true">🎓</div>
          <h3 className="education-degree">
            B.E. Computer Science &amp; Engineering (AI &amp; ML)
          </h3>
          <p className="education-institution">
            Sri Sairam Engineering College
          </p>
          <p className="education-year">Expected Graduation: 2029</p>
        </div>
      </div>
    </section>
  );
}
