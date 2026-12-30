import { GraduationCap, HeartHandshake, Palette, Sparkles } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './About.css';

const highlightIcons = [Sparkles, HeartHandshake, Palette];

export function About() {
  return (
    <section id="about" className="section section--tinted">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>About Me</span>
            </span>
            <h2 className="section-title">
              Where engineering logic meets <em>creative</em> craft.
            </h2>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal className="about-media-col">
            <figure className="about-photo-card surface-card">
              <div className="about-photo-card__img-wrap">
                <img
                  src={personalInfo.images.aboutPortrait}
                  alt="Krushna Patil smiling outdoors"
                  width="1448"
                  height="1086"
                  loading="lazy"
                />
              </div>
              <figcaption className="about-photo-card__caption">
                <strong>{personalInfo.name}</strong>
                <span>{personalInfo.identities.join(' · ')}</span>
              </figcaption>
            </figure>

            <div className="education-card surface-card">
              <div className="education-card__icon" aria-hidden="true">
                <GraduationCap size={22} />
              </div>
              <div>
                <span className="education-card__label">Education</span>
                <h3 className="education-card__degree">{aboutData.education.degree}</h3>
                <p className="education-card__school">{aboutData.education.institution}</p>
                <span className="education-card__years">{aboutData.education.duration}</span>
              </div>
            </div>
          </Reveal>

          <div className="about-copy-col">
            <Reveal delay={0.08}>
              <div className="about-prose surface-card">
                {aboutData.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <StaggerGrid className="about-highlights">
              {aboutData.highlights.map((group, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <StaggerItem key={group.label}>
                    <div className="highlight-card surface-card">
                      <div className="highlight-card__head">
                        <span className="highlight-card__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <h3>{group.label}</h3>
                      </div>
                      <ul className="highlight-card__list">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
