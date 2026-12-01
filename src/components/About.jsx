import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section about" aria-label="About me">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me a little better</p>
        </div>

        <div
          ref={ref}
          className={`about-content fade-in${isVisible ? ' visible' : ''}`}
        >
          <div className="about-text">
            <p>
              I&apos;m <strong>Sameer</strong>, a second-year B.E. Computer
              Science and Engineering (AI &amp; ML) student at{' '}
              <strong>Sri Sairam Engineering College</strong>. I&apos;m driven
              by curiosity and a desire to learn how technology can solve
              real-world problems.
            </p>
            <p>
              My interests span across software development, artificial
              intelligence, machine learning, and cloud computing. I enjoy
              working on projects that challenge me to learn new technologies
              and develop practical skills.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m exploring new tools,
              contributing to projects, and continuously expanding my knowledge
              in the ever-evolving world of technology.
            </p>
          </div>

          <div className="about-highlights stagger">
            <div className="highlight-card fade-in visible">
              <div className="highlight-icon" aria-hidden="true">🎓</div>
              <div className="highlight-value">2nd Year</div>
              <div className="highlight-label">B.E. CSE (AI &amp; ML)</div>
            </div>
            <div className="highlight-card fade-in visible">
              <div className="highlight-icon" aria-hidden="true">🤖</div>
              <div className="highlight-value">AI &amp; ML</div>
              <div className="highlight-label">Specialization</div>
            </div>
            <div className="highlight-card fade-in visible">
              <div className="highlight-icon" aria-hidden="true">☁️</div>
              <div className="highlight-value">AWS</div>
              <div className="highlight-label">Cloud Learning</div>
            </div>
            <div className="highlight-card fade-in visible">
              <div className="highlight-icon" aria-hidden="true">💻</div>
              <div className="highlight-value">React</div>
              <div className="highlight-label">Web Development</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
