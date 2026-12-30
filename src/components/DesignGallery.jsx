import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { designGalleryItems } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './DesignGallery.css';

const FILTERS = ['All', 'Canva', 'Figma'];

export function DesignGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const lightboxRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return designGalleryItems;
    return designGalleryItems.filter((item) => item.tool === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(
    () => ({
      All: designGalleryItems.length,
      Canva: designGalleryItems.filter((i) => i.tool === 'Canva').length,
      Figma: designGalleryItems.filter((i) => i.tool === 'Figma').length,
    }),
    []
  );

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activeItem && !dialog.open) {
      setZoomed(false);
      dialog.showModal();
    } else if (!activeItem && dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return undefined;

    const handleClose = () => setLightboxIndex(null);
    const handleClickOutside = (event) => {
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

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClickOutside);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleFilterChange = (filter) => {
    setLightboxIndex(null);
    setActiveFilter(filter);
  };

  return (
    <section id="design-gallery" className="section section--tinted">
      <div className="container">
        <Reveal>
          <div className="gallery-header">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow">
                <span className="section-eyebrow__dot" aria-hidden="true" />
                <span>Creative Work &amp; Design Gallery</span>
              </span>
              <h2 className="section-title">
                Visual storytelling across <em>Figma</em> &amp; <em>Canva</em>.
              </h2>
              <p className="section-subtitle">
                Actual UI/UX case studies, mobile interface explorations, campus event posters, passes, and editorial graphics—displayed in their original aspect ratios.
              </p>
            </div>

            <div className="gallery-filters" role="group" aria-label="Filter designs by tool">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                  aria-pressed={activeFilter === filter}
                  onClick={() => handleFilterChange(filter)}
                >
                  <span>{filter}</span>
                  <span className="filter-pill__count">{counts[filter]}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="gallery-masonry">
          {filteredItems.map((item, idx) => (
            <article key={item.id} className="gallery-card surface-card">
              <button
                type="button"
                className="gallery-card__trigger"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open full preview of ${item.title}`}
              >
                <div className="gallery-card__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                  />
                  <span className="gallery-card__zoom-hint" aria-hidden="true">
                    <Expand size={15} />
                    <span>Preview</span>
                  </span>
                </div>
              </button>

              <div className="gallery-card__body">
                <div className="gallery-card__meta">
                  <span className="gallery-tool-badge">{item.tool}</span>
                  <span className="gallery-cat">{item.category}</span>
                </div>
                <h3 className="gallery-card__title">{item.title}</h3>
                <p className="gallery-card__desc">{item.description}</p>

                {item.pdfs && (
                  <div className="gallery-card__pdfs">
                    {item.pdfs.map((pdf) => (
                      <a
                        key={pdf.href}
                        href={pdf.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pdf-link-chip"
                      >
                        <FileText size={13} aria-hidden="true" />
                        <span>{pdf.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={lightboxRef}
        className="lightbox-dialog"
        aria-labelledby="lightbox-title"
        closedby="any"
      >
        {activeItem && (
          <div className="lightbox-shell">
            <header className="lightbox-topbar">
              <div className="lightbox-topbar__info">
                <span className="gallery-tool-badge">{activeItem.tool}</span>
                <span className="gallery-cat">{activeItem.category}</span>
                <span className="lightbox-counter">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="lightbox-topbar__controls">
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Fit image to screen' : 'Zoom image'}
                  title={zoomed ? 'Fit to screen' : 'Zoom in'}
                >
                  {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  autoFocus
                >
                  <X size={19} />
                </button>
              </div>
            </header>

            <div className={`lightbox-stage ${zoomed ? 'is-zoomed' : ''}`}>
              <img
                src={activeItem.image}
                alt={activeItem.title}
                width={activeItem.width}
                height={activeItem.height}
              />
            </div>

            <footer className="lightbox-footer">
              <div className="lightbox-caption">
                <h2 id="lightbox-title" className="lightbox-title">
                  {activeItem.title}
                </h2>
                <p className="lightbox-desc">{activeItem.description}</p>
                {activeItem.pdfs && (
                  <div className="gallery-card__pdfs" style={{ marginTop: '0.65rem' }}>
                    {activeItem.pdfs.map((pdf) => (
                      <a
                        key={pdf.href}
                        href={pdf.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pdf-link-chip"
                      >
                        <FileText size={13} aria-hidden="true" />
                        <span>{pdf.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    );
                  }}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setZoomed(false);
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                  }}
                >
                  <span>Next</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
