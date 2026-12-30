import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  GitBranch,
  Layers,
  NotebookPen,
  Sparkles,
  X,
  Globe,
  Clock,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';
import './Projects.css';

function ProjectVisualPreview({ project }) {
  if (project.screenshot) {
    return (
      <div className="project-media project-media--image">
        <img src={project.screenshot} alt={`${project.title} preview`} loading="lazy" />
      </div>
    );
  }

  switch (project.visualType) {
    case 'notes-blueprint':
      return (
        <div className="project-media project-media--blueprint">
          <div className="blueprint-badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>Hackathon 2nd Runner-Up</span>
          </div>
          <div className="blueprint-notes-mock" aria-hidden="true">
            <div className="blueprint-notes-mock__bar">
              <span />
              <span />
              <span />
            </div>
            <div className="blueprint-notes-mock__lines">
              <div className="line line--title" />
              <div className="line" />
              <div className="line line--short" />
            </div>
          </div>
        </div>
      );

    case 'codecore-live-card':
      return (
        <div className="project-media project-media--codecore">
          <div className="blueprint-badge">
            <Globe size={14} aria-hidden="true" />
            <span>Live Deployment · Vercel</span>
          </div>
          <div className="codecore-preview-card" aria-hidden="true">
            <span className="codecore-preview-card__domain">codecore-rcpit.vercel.app</span>
            <p className="codecore-preview-card__caption">
              Official IT Club Portal · Events · Team · Initiatives
            </p>
          </div>
        </div>
      );

    case 'recursion-tree':
      return (
        <div className="project-media project-media--dsa">
          <div className="blueprint-badge">
            <GitBranch size={14} aria-hidden="true" />
            <span>Divide &amp; Conquer</span>
          </div>
          <div className="recursion-diagram" aria-hidden="true">
            <span className="rec-node rec-node--root">divide(0, n-1)</span>
            <div className="rec-branches">
              <span className="rec-node">left min/max</span>
              <span className="rec-node">right min/max</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="project-media project-media--notion">
          <div className="blueprint-badge">
            <Clock size={14} aria-hidden="true" />
            <span>In Progress</span>
          </div>
          <div className="blueprint-notes-mock" aria-hidden="true">
            <div className="blueprint-notes-mock__bar">
              <NotebookPen size={14} />
              <span>Workspace Blocks</span>
            </div>
            <div className="blueprint-notes-mock__lines">
              <div className="line line--title" />
              <div className="line line--short" />
            </div>
          </div>
        </div>
      );
  }
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const onClose = () => setSelectedProject(null);
    const onClickOutside = (event) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (!inside) dialog.close();
      }
    };

    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onClickOutside);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onClickOutside);
    };
  }, []);

  return (
    <section id="projects" className="section section--tinted">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>Featured Projects</span>
            </span>
            <h2 className="section-title">
              Selected builds rooted in <em>purpose</em> and clarity.
            </h2>
            <p className="section-subtitle">
              Real software projects verified against my resume—ranging from hackathon AI tools and live club platforms to algorithm visualizers.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="projects-grid">
          {projectsData.map((project) => (
            <StaggerItem key={project.id}>
              <article className="project-card surface-card">
                <ProjectVisualPreview project={project} />

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-card__category">{project.category}</span>
                    <span
                      className={`project-card__status ${
                        project.inProgress ? 'is-progress' : ''
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <ul className="project-card__tech" aria-label="Verified technologies">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tech-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn--soft btn--sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Layers size={15} aria-hidden="true" />
                      <span>Overview</span>
                    </button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Native <dialog> Project Overview Modal */}
      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby="project-modal-title"
        closedby="any"
      >
        {selectedProject && (
          <div className="project-modal__content">
            <div className="project-modal__head">
              <div>
                <span className="project-card__category">
                  {selectedProject.category} · {selectedProject.status}
                </span>
                <h2 id="project-modal-title" className="project-modal__title">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project overview"
                autoFocus
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            <ProjectVisualPreview project={selectedProject} />

            <p className="project-modal__details">{selectedProject.details}</p>

            <div>
              <h3 className="project-modal__subhead">Verified Stack &amp; Focus</h3>
              <ul className="project-card__tech">
                {selectedProject.technologies.map((tech) => (
                  <li key={tech} className="tech-chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-modal__footer">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
