import { Mail, Phone, ArrowUpRight, Heart } from 'lucide-react';
import { contactInfo, personalInfo } from '../data/portfolioData';
import { PlatformLogo } from './PlatformIcons';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__identity">
            <span className="brand-mark__badge" aria-hidden="true">
              {personalInfo.monogram}
            </span>
            <div>
              <strong>{personalInfo.name}</strong>
              <p className="site-footer__tagline">{personalInfo.tagline}</p>
            </div>
          </div>
          <p className="site-footer__meta">
            {personalInfo.identities.join(' · ')} · {personalInfo.location}
          </p>
        </div>

        <div className="site-footer__links-group">
          <div>
            <h3 className="site-footer__heading">Direct Contact</h3>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${contactInfo.primaryEmail}`}>
                  <Mail size={14} aria-hidden="true" />
                  <span>{contactInfo.primaryEmail}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.alternateEmail}`}>
                  <Mail size={14} aria-hidden="true" />
                  <span>{contactInfo.alternateEmail}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${contactInfo.phoneHref}`}>
                  <Phone size={14} aria-hidden="true" />
                  <span>{contactInfo.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Coding &amp; Social</h3>
            <ul className="site-footer__list">
              <li>
                <a
                  href={contactInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlatformLogo id="github" size={14} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.social.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlatformLogo id="codechef" size={14} />
                  <span>CodeChef</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlatformLogo id="leetcode" size={14} />
                  <span>LeetCode</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.social.geeksforgeeks}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlatformLogo id="geeksforgeeks" size={14} />
                  <span>GeeksforGeeks</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© {year} {personalInfo.name}. Crafted with care in React &amp; CSS.</p>
        <p className="site-footer__made">
          <span>Built for clarity, accessibility &amp; craft</span>
          <Heart size={13} aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
