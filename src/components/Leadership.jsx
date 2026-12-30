import { CheckCircle2, Mic2, Users } from 'lucide-react';
import { leadershipData } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './Leadership.css';

export function Leadership() {
  return (
    <section id="leadership" className="section section--tinted">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>Leadership &amp; Experience</span>
            </span>
            <h2 className="section-title">
              Growing communities through <em>collaboration</em> and initiative.
            </h2>
            <p className="section-subtitle">
              Student technical leadership, campus event hosting, and creative coordination—documented honestly without inflated titles.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="leadership-grid">
          {leadershipData.map((item, idx) => {
            const Icon = idx === 0 ? Users : Mic2;
            return (
              <StaggerItem key={item.id}>
                <article className="leadership-card surface-card">
                  <div className="leadership-card__header">
                    <span className="leadership-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <div>
                      <span className="leadership-card__period">{item.period}</span>
                      <h3 className="leadership-card__org">{item.organization}</h3>
                      <p className="leadership-card__role">{item.role}</p>
                    </div>
                  </div>

                  <p className="leadership-card__desc">{item.description}</p>

                  <div>
                    <h4 className="leadership-card__list-title">Key Responsibilities &amp; Strengths</h4>
                    <ul className="leadership-card__list">
                      {item.responsibilities.map((resp) => (
                        <li key={resp}>
                          <CheckCircle2 size={15} className="leadership-card__check" aria-hidden="true" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
