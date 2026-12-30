import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Pause,
  Play,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { contactInfo, personalInfo } from '../data/portfolioData';
import { PlatformLogo } from './PlatformIcons';
import { HeroSparkles } from './HeroSparkles';
import './Hero.css';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  const currentRole = personalInfo.rotatingRoles[roleIndex];

  const socialItems = [
    {
      id: 'github',
      label: 'GitHub',
      href: contactInfo.social.github,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: contactInfo.social.leetcode,
    },
    {
      id: 'codechef',
      label: 'CodeChef',
      href: contactInfo.social.codechef,
    },
    {
      id: 'geeksforgeeks',
      label: 'GeeksforGeeks',
      href: contactInfo.social.geeksforgeeks,
    },
  ];

  return (
    <section id="top" className="hero">
      {/* Subtle animated pastel backdrop & varied sparkle signs */}
      <div className="hero__ambient" aria-hidden="true">
        <HeroSparkles />
        <div className="hero__blob hero__blob--one" />
        <div className="hero__blob hero__blob--two" />
        <div className="hero__blob hero__blob--three" />
      </div>

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__top-row">
            <span className="availability-badge">
              <span className="availability-badge__dot" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </span>

            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              <span>Shirpur, Maharashtra</span>
            </span>
          </div>

          <ul className="hero__identities" aria-label="Core identities">
            {personalInfo.identities.map((identity) => (
              <li key={identity} className="hero__identity-pill">
                {identity}
              </li>
            ))}
          </ul>

          <p className="hero__name-line">
            Hi, I&apos;m <strong>{personalInfo.name}</strong>
          </p>

          <h1 className="hero__heading">
            Building ideas into <em>meaningful</em> digital experiences.
          </h1>

          <div className="hero__role-row">
            <span className="hero__role-prefix">Currently exploring as a</span>
            <div className="hero__role-ticker" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  className="hero__role-value"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </div>
            {!prefersReducedMotion && (
              <button
                type="button"
                className="hero__ticker-toggle"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play role rotation' : 'Pause role rotation'}
                title={paused ? 'Play role rotation' : 'Pause role rotation'}
              >
                {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
              </button>
            )}
          </div>

          <p className="hero__supporting">{personalInfo.supportingText}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--soft">
              <Mail size={17} aria-hidden="true" />
              <span>Let&apos;s Connect</span>
            </a>
            <a
              href={personalInfo.resume.url}
              download={personalInfo.resume.fileName}
              className="btn btn--outline"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Coding and social profiles">
            {socialItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label={item.label}
                title={item.label}
              >
                <PlatformLogo id={item.id} size={19} />
              </a>
            ))}
            <a
              href={`mailto:${contactInfo.primaryEmail}`}
              className="hero__social-icon"
              aria-label="Email Krushna Patil"
              title={contactInfo.primaryEmail}
            >
              <Mail size={19} aria-hidden="true" />
            </a>
            {contactInfo.social.linkedin ? (
              <a
                href={contactInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-icon"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <PlatformLogo id="linkedin" size={19} />
              </a>
            ) : (
              <span
                className="hero__social-placeholder"
                title="LinkedIn URL placeholder — update in src/data/portfolioData.js"
              >
                <PlatformLogo id="linkedin" size={16} />
                <span>LinkedIn Soon</span>
              </span>
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            <div className="portrait-stage__halo" aria-hidden="true" />
            <figure className="portrait-frame">
              <img
                src={personalInfo.images.heroPortrait}
                alt="Portrait of Krushna Patil"
                width="941"
                height="1672"
                fetchPriority="high"
              />
            </figure>

            <motion.div
              className="floating-chip floating-chip--top"
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={15} className="floating-chip__icon" aria-hidden="true" />
              <div>
                <strong>B.Tech IT &apos;28</strong>
                <span>RCPIT, Shirpur</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
