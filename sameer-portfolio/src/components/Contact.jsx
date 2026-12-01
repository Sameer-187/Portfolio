import { useScrollReveal } from '../hooks/useScrollReveal';

const CONTACT_LINKS = [
  {
    label: 'LinkedIn',
    icon: '💼',
    url: 'https://www.linkedin.com/in/sameer-kassim-175995384/',
  },
  {
    label: 'GitHub',
    icon: '🐙',
    url: 'https://github.com/Sameer-187',
  },
];

const EMAIL_PLACEHOLDER = 'your.email@example.com'; // TODO: Replace with your real email

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">I&apos;d love to hear from you</p>
        </div>

        <div
          ref={ref}
          className={`contact-content fade-in${isVisible ? ' visible' : ''}`}
        >
          <p className="contact-description">
            Whether you have a question, want to collaborate on a project, or
            just want to say hi — feel free to reach out. I&apos;m always open
            to learning opportunities and interesting conversations.
          </p>

          <div className="contact-links">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="contact-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${link.label} profile`}
              >
                <span className="contact-link-icon" aria-hidden="true">
                  {link.icon}
                </span>
                {link.label}
              </a>
            ))}

            <a
              href={`mailto:${EMAIL_PLACEHOLDER}`}
              className="contact-link"
              aria-label="Send me an email"
            >
              <span className="contact-link-icon" aria-hidden="true">📧</span>
              Email
            </a>
          </div>

          <div className="contact-email-btn">
            <a
              href={`mailto:${EMAIL_PLACEHOLDER}`}
              className="btn btn-primary"
            >
              Say Hello 👋
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
