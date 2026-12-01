export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      {/* Background decorative gradients */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-gradient purple"></div>
        <div className="hero-bg-gradient blue"></div>
      </div>

      <div className="container hero-content">
        <p className="hero-greeting">Hi, I&apos;m</p>
        <h1 className="hero-name">
          <span className="gradient-text">Sameer</span>
        </h1>
        <p className="hero-role">CSE (AI &amp; ML) Student | Aspiring Software Developer</p>
        <p className="hero-description">
          Passionate about building software, exploring artificial intelligence
          and machine learning, and learning cloud technologies. Currently
          pursuing my B.E. in Computer Science with a specialization in AI &amp; ML.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>
      </div>

      {/* Decorative code snippet for large screens */}
      <div className="hero-decoration" aria-hidden="true">
        <div className="code-block">
          <span className="comment">{'// About me'}</span>{'\n'}
          <span className="keyword">const</span> sameer = {'{'}{'\n'}
          {'  '}role: <span className="string">&quot;Student Developer&quot;</span>,{'\n'}
          {'  '}focus: <span className="string">&quot;AI &amp; ML&quot;</span>,{'\n'}
          {'  '}loves: <span className="string">&quot;Building things&quot;</span>,{'\n'}
          {'}'};
        </div>
      </div>
    </section>
  );
}
