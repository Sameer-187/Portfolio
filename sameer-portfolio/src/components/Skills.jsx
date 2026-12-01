import { useScrollReveal } from '../hooks/useScrollReveal';

const SKILL_CATEGORIES = [
  {
    icon: '⌨️',
    title: 'Programming',
    skills: ['Python', 'C'],
  },
  {
    icon: '🌐',
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    icon: '☁️',
    title: 'Cloud',
    skills: ['AWS'],
  },
  {
    icon: '🛠️',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section" aria-label="Technical skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Technologies I&apos;ve been working with</p>
        </div>

        <div
          ref={ref}
          className={`skills-grid stagger${isVisible ? '' : ''}`}
        >
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className={`skill-category fade-in${isVisible ? ' visible' : ''}`}
            >
              <div className="skill-category-icon" aria-hidden="true">
                {category.icon}
              </div>
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-items">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
