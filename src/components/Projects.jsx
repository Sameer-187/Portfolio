import { useScrollReveal } from '../hooks/useScrollReveal';

const PROJECTS = [
  {
    id: 'ecosweep',
    title: 'EcoSweep',
    description:
      'An AI-based plastic pollution detection and removal framework. A project concept and prototype focused on detecting and mapping plastic pollution using artificial intelligence techniques.',
    tags: ['Python', 'AI / ML', 'Computer Vision'],
    emoji: '🌊',
    bannerGradient: 'linear-gradient(135deg, #055073, #58d1ec)',
    github: '#', // TODO: Replace with actual GitHub URL
    demo: null,
  },
  {
    id: 'tracebite',
    title: 'TraceBite',
    description:
      'A food traceability platform that tracks products from farm to market, ensuring transparency, authenticity, and accountability throughout the supply chain.',
    tags: ['Mobile App', 'Health', 'Tracking'],
    emoji: '🥭',
    bannerGradient: 'linear-gradient(135deg, #0c3707c1, #1dcf2fba)',
    github: '#', // TODO: Replace with actual GitHub URL
    demo: null,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description:
      'This responsive developer portfolio built with React.js and Vite, designed for static deployment on AWS S3 and CloudFront.',
    tags: ['React.js', 'Vite', 'AWS S3', 'CloudFront'],
    emoji: '🚀',
    bannerGradient: 'linear-gradient(135deg, #1e3a5f, #3b82f6)',
    github: 'https://github.com/Sameer-187',
    demo: null,
  },
  {
    id: 'routeresilience',
    title: 'RouteResilience',
    description:
      'A project to heal maps and predict roads and routes',
    tags: ['Navigation', 'tracking'],
    emoji: '📍',
    bannerGradient: 'linear-gradient(135deg, #5a0d19, #e60f0f)',
    github: '#',
    demo: null,
  },
];

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section projects" aria-label="Projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Some things I&apos;ve built and worked on</p>
        </div>

        <div ref={ref} className="projects-grid stagger">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card fade-in${isVisible ? ' visible' : ''}`}
            >
              <div
                className="project-banner"
                style={{ background: project.bannerGradient }}
                aria-hidden="true"
              >
                {project.emoji}
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — GitHub repository`}
                    >
                      ↗ GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — Live demo`}
                    >
                      ↗ Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
