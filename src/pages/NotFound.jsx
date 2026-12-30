import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './NotFound.css';

export function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <div className="not-found__card surface-card">
          <span className="section-eyebrow">
            <span className="section-eyebrow__dot" aria-hidden="true" />
            <span>404 · Page Not Found</span>
          </span>
          <h1 className="not-found__title">
            This page drifted off the <em>canvas</em>.
          </h1>
          <p className="not-found__desc">
            The route you followed doesn&apos;t exist. Head back to the main portfolio to explore my projects, design gallery, and coding journey.
          </p>
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
