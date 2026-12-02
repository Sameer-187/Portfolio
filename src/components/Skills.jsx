import { useScrollReveal } from '../hooks/useScrollReveal';
import SkillOrbit from './SkillOrbit';

const SKILL_GROUPS = [
  {
    index: '01',
    title: 'Programming',
    subtitle: 'Foundations & problem solving',
    items: [
      { name: 'Python', level: 'Intermediate', steps: 2 },
      { name: 'C', level: 'Beginner', steps: 1 },
      { name: 'Java', level: 'NPTEL Certified', steps: 1 },
    ],
  },
  {
    index: '02',
    title: 'Web Development',
    subtitle: 'Interfaces & client architecture',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'React.js' },
    ],
  },
  {
    index: '03',
    title: 'Cloud',
    subtitle: 'Deployment & infrastructure learning',
    items: [{ name: 'AWS' }],
  },
  {
    index: '04',
    title: 'Tools',
    subtitle: 'Version control & environment',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
    ],
  },
];

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section skills" tabIndex={-1} aria-label="Technical skills">
      <div className="container">
        <div className="section-intro">
          <p className="section-kicker">02 — Late Afternoon Light</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-lead">
            Languages, web technologies, and tools I&apos;ve been working with.
          </p>
        </div>

        <div
          ref={ref}
          className={`skills-showcase reveal${isVisible ? ' is-visible' : ''}`}
        >
          <SkillOrbit />

          <div className="skills-editorial">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="skill-band">
                <div className="skill-band-meta">
                  <span className="skill-band-index">{group.index}</span>
                  <div>
                    <h3 className="skill-band-title">{group.title}</h3>
                    <p className="skill-band-subtitle">{group.subtitle}</p>
                  </div>
                </div>

                <ul className="skill-band-items">
                  {group.items.map((item) => (
                    <li key={item.name} className="skill-entry">
                      <span className="skill-entry-name">{item.name}</span>
                      {item.level && (
                        <span className="skill-proficiency">
                          <span className="skill-level-text">{item.level}</span>
                          <span
                            className="skill-bars"
                            aria-hidden="true"
                          >
                            {[1, 2, 3].map((step) => (
                              <span
                                key={step}
                                className={`skill-bar${step <= item.steps ? ' filled' : ''}`}
                              />
                            ))}
                          </span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
