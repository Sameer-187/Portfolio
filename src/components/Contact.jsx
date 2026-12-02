import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const EMAIL_ADDRESS = 'kassimsameer187@gmail.com';
const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=kassimsameer187@gmail.com';
const MAILTO_FALLBACK_URL = `mailto:${EMAIL_ADDRESS}`;

const CONTACT_CHANNELS = [
  {
    label: 'LinkedIn',
    handle: 'sameer-kassim',
    url: 'https://www.linkedin.com/in/sameer-kassim-175995384/',
    icon: LinkedInIcon,
    external: true,
    ariaLabel: 'Visit my LinkedIn profile',
  },
  {
    label: 'GitHub',
    handle: 'Sameer-187',
    url: 'https://github.com/Sameer-187',
    icon: GitHubIcon,
    external: true,
    ariaLabel: 'Visit my GitHub profile',
  },
  {
    label: 'Email',
    handle: 'kassimsameer187',
    url: GMAIL_COMPOSE_URL,
    icon: MailIcon,
    external: true,
    ariaLabel: `Compose an email to ${EMAIL_ADDRESS} in Gmail`,
  },
];

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="section contact" tabIndex={-1} aria-label="Contact">
      <div className="container">
        <div
          ref={ref}
          className={`contact-shell reveal${isVisible ? ' is-visible' : ''}`}
        >
          <p className="section-kicker">06 — Nightfall</p>
          <h2 className="contact-heading">
            The sun sets, and the conversation begins.
          </h2>
          <p className="contact-description">
            Whether you have an internship opportunity, a project collaboration,
            or simply want to say hello — I&apos;d be glad to connect.
          </p>

          <div className="contact-channels">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.url}
                  className="contact-channel"
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={channel.ariaLabel}
                >
                  <span className="contact-channel-icon">
                    <Icon />
                  </span>
                  <span className="contact-channel-meta">
                    <span className="contact-channel-label">{channel.label}</span>
                    <span className="contact-channel-handle">{channel.handle}</span>
                  </span>
                  <ArrowUpRightIcon className="contact-channel-arrow" />
                </a>
              );
            })}
          </div>

          <p className="contact-fallback">
            Don&apos;t use Gmail?{' '}
            <a
              href={MAILTO_FALLBACK_URL}
              className="contact-fallback-link"
              aria-label={`Open your default email app to write to ${EMAIL_ADDRESS}`}
            >
              Open in your default email app
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
