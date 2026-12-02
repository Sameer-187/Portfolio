import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';

const PROJECTS = [
  {
    id: 'ecosweep',
    number: '01',
    title: 'EcoSweep',
    category: 'AI & Sustainability',
    status: 'Concept',
    description:
      'An AI-based plastic pollution detection and removal framework. A project concept and prototype focused on detecting and mapping plastic pollution using artificial intelligence techniques.',
    tags: ['Python', 'AI / ML', 'Computer Vision'],
    github: null, // TODO: Add EcoSweep repository URL when public
    demo: null,
    accent: 'var(--golden-yellow)',
    span: 'wide',
  },
  {
    id: 'tracebite',
    number: '02',
    title: 'TraceBite',
    category: 'Supply Chain',
    status: 'Platform Concept',
    description:
      'A food traceability platform that tracks products from farm to market, ensuring transparency, authenticity, and accountability throughout the supply chain.',
    tags: ['Food', 'Health', 'Tracking'],
    github: 'https://github.com/Sameer-187/Tracebite-food-transparency',
    demo: null,
    accent: 'var(--warm-coral)',
    span: 'narrow',
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Personal Portfolio',
    category: 'Web Engineering',
    status: 'Live Project',
    description:
      'This responsive developer portfolio built with React.js and Vite, designed for static deployment on AWS S3 and CloudFront.',
    tags: ['React.js', 'Vite', 'AWS', 'CloudFront'],
    github: 'https://github.com/Sameer-187/Portfolio',
    demo: null,
    accent: 'var(--sunset-orange)',
    span: 'narrow',
  },
  {
    id: 'routeresilience',
    number: '04',
    title: 'RouteResilience',
    category: 'Navigation',
    status: 'In Exploration',
    description:
      'An AI-powered system that analyzes road networks to detect vulnerabilities, identify broken connections, and suggest resilient alternative routes.',
    tags: ['Navigation', 'Tracking', 'Maps'],
    github: null, // TODO: Add RouteResilience repository URL when public
    demo: null,
    accent: 'var(--dusty-rose)',
    span: 'wide',
  },
];

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section projects" tabIndex={-1} aria-label="Projects">
      <div className="container">
        <div className="section-intro">
          <p className="section-kicker">03 — Descending Sun</p>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-lead">
            Concepts, prototypes, and builds exploring AI, traceability,
            resilient mapping, and the web.
          </p>
        </div>

        <div
          ref={ref}
          className={`projects-editorial reveal${isVisible ? ' is-visible' : ''}`}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-tile project-tile--${project.span}`}
              style={{ '--tile-accent': project.accent }}
            >
              <div className="project-tile-top">
                <span className="project-number">{project.number}</span>
                <span className="project-meta">
                  {project.category} · {project.status}
                </span>
              </div>

              <h3 className="project-tile-title">{project.title}</h3>

              <p className="project-tile-desc">{project.description}</p>

              <ul className="project-tile-tags" aria-label="Technologies used">
                {project.tags.map((tag) => (
                  <li key={tag} className="project-tag-pill">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="project-tile-footer">
                {project.github ? (
                  <a
                    href={project.github}
                    className="project-ext-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <GitHubIcon />
                    <span>View on GitHub</span>
                    <ArrowUpRightIcon className="link-arrow" />
                  </a>
                ) : (
                  <span className="project-status-note">
                    Repository coming soon
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    className="project-ext-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon className="link-arrow" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
