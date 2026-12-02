import { useScrollReveal } from '../hooks/useScrollReveal';

const ABOUT_FACTS = [
  { label: 'Academic Stage', value: '2nd Year', note: 'B.E. CSE (AI & ML)' },
  { label: 'Institution', value: 'Sri Sairam', note: 'Engineering College' },
  { label: 'Core Focus', value: 'AI & ML', note: 'Applied Intelligence' },
  { label: 'Exploration', value: 'AWS & React', note: 'Cloud & Web Craft' },
];

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section about" tabIndex={-1} aria-label="About me">
      <div className="container">
        <div className="section-intro">
          <p className="section-kicker">01 — Golden Hour</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-lead">
            Where curiosity meets practical engineering.
          </p>
        </div>

        <div
          ref={ref}
          className={`about-layout reveal${isVisible ? ' is-visible' : ''}`}
        >
          <div className="about-narrative">
            <p className="about-lead">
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

          <dl className="about-ledger">
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.label} className="ledger-row">
                <dt className="ledger-label">{fact.label}</dt>
                <dd className="ledger-detail">
                  <span className="ledger-value">{fact.value}</span>
                  <span className="ledger-note">{fact.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
