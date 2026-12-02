import { useState } from 'react';
import {
  AwsLogo,
  CLogo,
  Css3Logo,
  GitHubLogo,
  GitLogo,
  Html5Logo,
  JavaLogo,
  JavaScriptLogo,
  PythonLogo,
  ReactLogo,
} from './TechLogos';

const INNER_ORBIT = [
  { name: 'Python', detail: 'Intermediate · Core Programming', angle: 0, Logo: PythonLogo },
  { name: 'C', detail: 'Beginner · Foundations', angle: 72, Logo: CLogo },
  { name: 'Java', detail: 'Certified · NPTEL Programming in Java', angle: 144, Logo: JavaLogo },
  { name: 'HTML5', detail: 'Web Development · Semantic Markup', angle: 216, Logo: Html5Logo },
  { name: 'CSS3', detail: 'Web Development · Layout & Styling', angle: 288, Logo: Css3Logo },
];

const OUTER_ORBIT = [
  { name: 'JavaScript', detail: 'Web Development · Interactive Logic', angle: 36, Logo: JavaScriptLogo },
  { name: 'React', detail: 'Web Development · Component UI', angle: 108, Logo: ReactLogo },
  { name: 'AWS', detail: 'Cloud Learning · Static Hosting & Foundations', angle: 180, Logo: AwsLogo },
  { name: 'Git', detail: 'Tools · Version Control', angle: 252, Logo: GitLogo },
  { name: 'GitHub', detail: 'Tools · Collaboration & Repositories', angle: 324, Logo: GitHubLogo },
];

function OrbitRing({ items, ringClass, onInspect, onLeave, activeName }) {
  return (
    <div className={`orbit-ring ${ringClass}`}>
      {items.map((item) => {
        const Logo = item.Logo;
        const isActive = activeName === item.name;
        return (
          <div
            key={item.name}
            className="orbit-slot"
            style={{ '--angle': `${item.angle}deg` }}
          >
            <div className="orbit-counter">
              <button
                type="button"
                className={`orbit-node${isActive ? ' is-active' : ''}`}
                aria-label={`${item.name}: ${item.detail}`}
                onMouseEnter={() => onInspect(item)}
                onMouseLeave={onLeave}
                onFocus={() => onInspect(item)}
                onBlur={onLeave}
                onClick={() => onInspect(item)}
              >
                <Logo />
                <span className="orbit-tooltip" aria-hidden="true">
                  {item.name}
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function SkillOrbit() {
  const [inspected, setInspected] = useState(null);

  return (
    <div className="skill-orbit-panel">
      <div
        className={`orbit-system${inspected ? ' is-paused' : ''}`}
        role="region"
        aria-label="Interactive rotating tech stack orbit"
      >
        {/* Subtle celestial orbit tracks */}
        <div className="orbit-track orbit-track--outer" aria-hidden="true" />
        <div className="orbit-track orbit-track--inner" aria-hidden="true" />

        {/* Central medallion (not a sun — twilight celestial hub) */}
        <div className="orbit-core">
          <span className="orbit-core-eyebrow">MY</span>
          <span className="orbit-core-title">
            <strong>TECH</strong> <strong>STACK</strong>
          </span>
        </div>

        <OrbitRing
          items={INNER_ORBIT}
          ringClass="orbit-ring--inner"
          onInspect={setInspected}
          onLeave={() => setInspected(null)}
          activeName={inspected?.name ?? null}
        />
        <OrbitRing
          items={OUTER_ORBIT}
          ringClass="orbit-ring--outer"
          onInspect={setInspected}
          onLeave={() => setInspected(null)}
          activeName={inspected?.name ?? null}
        />
      </div>

      <p className="orbit-caption" aria-live="polite">
        {inspected ? (
          <>
            <strong>{inspected.name}</strong>
            <span> — {inspected.detail}</span>
          </>
        ) : (
          'Hover or focus an icon to pause the orbit'
        )}
      </p>
    </div>
  );
}
