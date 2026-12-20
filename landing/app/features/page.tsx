import React from 'react';
import { FEATURES } from '@/lib/site-data';

export default function FeaturesPage() {
  return (
    <main className="container" style={{ paddingTop: 48 }}>
      <section>
        <div className="section-head">
          <span className="section-kicker">Architecture &amp; Optics</span>
          <h1>Every feature inside AG Prism</h1>
          <p>
            Designed for 300Hz fluidity, zero runtime dependencies, and strict
            host safety on Google Antigravity.
          </p>
        </div>

        <div className="bento" style={{ marginBottom: 36 }}>
          {FEATURES.map((item) => (
            <article className="card" key={item.title}>
              <div className="card-icon">
                <i className={item.icon} aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>

        <div className="showcase-card">
          <img
            src="/assets/screenshots/optics.webp"
            alt="512K context vial, reasoning effort slider and Orchestrator cut crystal"
          />
          <div className="showcase-meta">
            <h3>512K Context Vial &amp; Reasoning Effort Slider</h3>
            <p>
              Live context slices, 5-hour quota pools, starfield effort tiers,
              and Orchestrator cut-crystal bar.
            </p>
          </div>
        </div>

        <div className="showcase-grid">
          <div className="showcase-card">
            <img
              src="/assets/screenshots/companions.webp"
              alt="Pixel companions"
            />
            <div className="showcase-meta">
              <h3>Pixel Companions</h3>
              <p>
                Interactive Clawd, purple cat, and mini crabs that doze off when
                idle.
              </p>
            </div>
          </div>
          <div className="showcase-card">
            <img
              src="/assets/screenshots/chat-mode.webp"
              alt="Chat Mode Beta"
            />
            <div className="showcase-meta">
              <h3>Chat Mode (Beta)</h3>
              <p>
                Isolated everyday chat workspace with folders and project-scoped
                permissions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
