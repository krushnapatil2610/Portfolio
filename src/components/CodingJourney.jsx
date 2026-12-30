import { ArrowUpRight } from 'lucide-react';
import { codingJourneyData } from '../data/portfolioData';
import { PlatformLogo } from './PlatformIcons';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './CodingJourney.css';

export function CodingJourney() {
  return (
    <section id="coding-journey" className="section coding-section">
      <div className="container">
        <div className="coding-shell">
          <Reveal>
            <div className="section-header section-header--center">
              <span className="section-eyebrow">
                <span className="section-eyebrow__dot" aria-hidden="true" />
                <span>Coding Profiles</span>
              </span>
              <h2 className="section-title">{codingJourneyData.title}</h2>
              <p className="section-subtitle">{codingJourneyData.subtitle}</p>
            </div>
          </Reveal>

          <StaggerGrid className="coding-grid">
            {codingJourneyData.profiles.map((profile) => (
              <StaggerItem key={profile.id}>
                <article
                  className="coding-card"
                  style={{
                    '--platform-color': profile.brandColor,
                    '--platform-dark-color': profile.brandDarkColor,
                  }}
                >
                  <div className="coding-card__top">
                    <span className="coding-card__logo" aria-hidden="true">
                      <PlatformLogo id={profile.id} size={26} />
                    </span>
                    <span className="coding-card__stat">{profile.stat}</span>
                  </div>

                  <div className="coding-card__identity">
                    <h3 className="coding-card__name">{profile.name}</h3>
                    <p className="coding-card__handle">{profile.username}</p>
                  </div>

                  <p className="coding-card__desc">{profile.description}</p>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm coding-card__cta"
                  >
                    <span>Visit Profile</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
