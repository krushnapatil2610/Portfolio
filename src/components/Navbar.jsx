import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import './Navbar.css';

export function Navbar({ theme, onToggleTheme, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return undefined;

    const handleClose = () => setDrawerOpen(false);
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

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setDrawerOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            if (location.pathname !== '/') {
              navigate('/');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span className="brand-mark__badge" aria-hidden="true">
            {personalInfo.monogram}
          </span>
          <span className="brand-mark__text">
            <strong>{personalInfo.name}</strong>
            <small>Portfolio</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="desktop-nav__list">
            {navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    className={`desktop-nav__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.9} aria-hidden="true" />
            )}
            <span className="theme-toggle__label">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          <a
            href={personalInfo.resume.url}
            download={personalInfo.resume.fileName}
            className="btn btn--soft btn--sm header-resume-btn"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-dialog"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native <dialog> Mobile & Tablet Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-dialog"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        closedby="any"
      >
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <span className="brand-mark__badge" aria-hidden="true">
              {personalInfo.monogram}
            </span>
            <span className="mobile-drawer__title">{personalInfo.name}</span>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links">
            <ul className="mobile-drawer__links">
              {navLinks.map((link) => {
                const isActive = location.pathname === '/' && activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`/#${link.id}`}
                      className={`mobile-drawer__link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleNavClick(e, link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href={personalInfo.resume.url}
              download={personalInfo.resume.fileName}
              className="btn btn--primary mobile-drawer__resume"
              onClick={() => setDrawerOpen(false)}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
