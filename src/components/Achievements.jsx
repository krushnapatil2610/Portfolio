import { Award, Braces, Code2, Sparkles, Terminal, Trophy } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './Achievements.css';

const iconMap = {
  trophy: Trophy,
  award: Award,
  code: Code2,
  terminal: Terminal,
  braces: Braces,
  sparkles: Sparkles,
};

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>Achievements</span>
            </span>
            <h2 className="section-title">
              Milestones in <em>hackathons</em>, design, and problem solving.
            </h2>
            <p className="section-subtitle">
              Every award and problem-solving figure below is verified directly from my resume.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="achievements-grid">
          {achievementsData.map((item) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <StaggerItem key={item.id}>
                <article className="achievement-card surface-card">
                  <div className="achievement-card__top">
                    <span className="achievement-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="achievement-card__badge">{item.badge}</span>
                  </div>

                  <p className="achievement-card__metric">{item.metric}</p>
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
