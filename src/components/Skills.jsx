import {
  Code2,
  Cpu,
  Database,
  Globe,
  Palette,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './Skills.css';

const categoryIcons = {
  programming: Code2,
  web: Globe,
  database: Database,
  design: Palette,
  tools: Wrench,
  'core-cs': Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>Skills &amp; Expertise</span>
            </span>
            <h2 className="section-title">
              A balanced toolkit across <em>code</em> and <em>design</em>.
            </h2>
            <p className="section-subtitle">
              Verified technical languages, web frameworks, design tools, and core computer science foundations documented in my resume.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <StaggerItem key={category.id}>
                <article className="skill-card surface-card">
                  <div className="skill-card__top">
                    <span className="skill-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="skill-card__title">{category.title}</h3>
                      <p className="skill-card__desc">{category.description}</p>
                    </div>
                  </div>

                  <ul className="skill-card__tags" aria-label={`${category.title} skills`}>
                    {category.items.map((item) => (
                      <li key={item} className="skill-pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
