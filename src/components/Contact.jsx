import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { contactInfo, personalInfo } from '../data/portfolioData';
import { PlatformLogo } from './PlatformIcons';
import { Reveal } from './Reveal';
import './Contact.css';

export function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const socialProfiles = [
    { id: 'github', label: 'GitHub', href: contactInfo.social.github },
    { id: 'geeksforgeeks', label: 'GeeksforGeeks', href: contactInfo.social.geeksforgeeks },
    { id: 'leetcode', label: 'LeetCode', href: contactInfo.social.leetcode },
    { id: 'codechef', label: 'CodeChef', href: contactInfo.social.codechef },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" aria-hidden="true" />
              <span>Contact</span>
            </span>
            <h2 className="section-title">{contactInfo.heading}</h2>
            <p className="section-subtitle">{contactInfo.description}</p>
          </div>
        </Reveal>

        <div className="contact-layout">
          <Reveal className="contact-info-col">
            <div className="contact-card surface-card">
              <h2 className="contact-card__heading">Direct Channels</h2>

              <div className="contact-channels">
                <div className="channel-row">
                  <div className="channel-row__main">
                    <span className="channel-row__icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="channel-row__label">Primary Email</span>
                      <a
                        href={`mailto:${contactInfo.primaryEmail}`}
                        className="channel-row__value"
                      >
                        {contactInfo.primaryEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy('primary', contactInfo.primaryEmail)}
                    aria-label="Copy primary email"
                    title="Copy primary email"
                  >
                    {copiedKey === 'primary' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="channel-row">
                  <div className="channel-row__main">
                    <span className="channel-row__icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="channel-row__label">Alternate Email</span>
                      <a
                        href={`mailto:${contactInfo.alternateEmail}`}
                        className="channel-row__value"
                      >
                        {contactInfo.alternateEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy('alt', contactInfo.alternateEmail)}
                    aria-label="Copy alternate email"
                    title="Copy alternate email"
                  >
                    {copiedKey === 'alt' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="channel-row">
                  <div className="channel-row__main">
                    <span className="channel-row__icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="channel-row__label">Phone</span>
                      <a
                        href={`tel:${contactInfo.phoneHref}`}
                        className="channel-row__value"
                      >
                        {contactInfo.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy('phone', contactInfo.phoneDisplay)}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="channel-row">
                  <div className="channel-row__main">
                    <span className="channel-row__icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <span className="channel-row__label">Location</span>
                      <span className="channel-row__value">{personalInfo.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-resume-box">
                <a
                  href={personalInfo.resume.url}
                  download={personalInfo.resume.fileName}
                  className="btn btn--primary contact-resume-btn"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>

              <div className="contact-socials">
                <h3 className="contact-socials__title">Profiles</h3>
                <div className="contact-socials__list">
                  {socialProfiles.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                    >
                      <PlatformLogo id={item.id} size={16} />
                      <span>{item.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ))}

                  {contactInfo.social.linkedin ? (
                    <a
                      href={contactInfo.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                    >
                      <PlatformLogo id="linkedin" size={16} />
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="social-pill social-pill--placeholder"
                      title="Editable placeholder in src/data/portfolioData.js"
                    >
                      <PlatformLogo id="linkedin" size={16} />
                      <span>LinkedIn (Placeholder)</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
