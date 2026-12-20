'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PrismLogo from '@/components/PrismLogo';
import {
  CURRENT_VERSION,
  FEATURES,
  GITHUB_URL,
  THEMES,
  type ThemeId,
} from '@/lib/site-data';

const COMMANDS = [
  'npm run install:plugin',
  'npm run build:installer',
  'node tools/install-plugin.cjs --status',
];

export default function LandingClient() {
  const [theme, setTheme] = useState<ThemeId>('obsidian');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const cur = document.documentElement.getAttribute('data-theme') as ThemeId | null;
      if (cur && THEMES.some((t) => t.id === cur)) setTheme(cur);
    };
    sync();
    window.addEventListener('ag-prism-theme', sync);
    return () => window.removeEventListener('ag-prism-theme', sync);
  }, []);

  function selectTheme(id: ThemeId) {
    setTheme(id);
    document.documentElement.setAttribute('data-theme', id);
    window.dispatchEvent(new CustomEvent('ag-prism-theme', { detail: id }));
  }

  const activeTheme = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  const heroSrc = activeTheme.isLight
    ? '/assets/screenshots/hero-light.webp'
    : '/assets/screenshots/hero-dark.webp';

  async function handleCopy(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => {
        setCopiedCmd((cur) => (cur === cmd ? null : cur));
      }, 1400);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <main id="top" className="container">
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          <span>{CURRENT_VERSION} · Windows &amp; macOS Universal · GPL-3.0</span>
        </div>
        <PrismLogo size={80} className="hero-logo" />
        <h1>
          A native <span className="prism-text">optical UI suite</span> for
          Google Antigravity
        </h1>
        <p className="hero-sub">
          Four dark &amp; daylight themes, a living 512K context vial, starfield
          reasoning effort slider, pixel companions, live wallpaper (Beta), and
          Chat Mode — all in a zero-dependency local plugin.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/download">
            Download for Your OS
          </Link>
          <Link className="btn btn-secondary" href="/themes">
            Explore 4 Themes
          </Link>
          <a
            className="btn btn-secondary"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
          </a>
        </div>
        <div className="hero-frame">
          <img src={heroSrc} alt="AG Prism Showcase" />
        </div>
        <p className="hero-caption">
          AG Prism is an independent open-source project and is not
          affiliated with or endorsed by Google LLC.
        </p>
      </section>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-value prism-text">4 Themes</div>
          <div className="stat-label">Dark &amp; Daylight Presets</div>
        </div>
        <div className="stat-card">
          <div className="stat-value prism-text">512K</div>
          <div className="stat-label">Living Context Vial</div>
        </div>
        <div className="stat-card">
          <div className="stat-value prism-text">9 Locales</div>
          <div className="stat-label">Full Internationalization</div>
        </div>
        <div className="stat-card">
          <div className="stat-value prism-text">0 fps</div>
          <div className="stat-label">Idle Sleep &amp; 0 Runtime Deps</div>
        </div>
      </div>

      <section id="features">
        <div className="section-head">
          <span className="section-kicker">Highlights</span>
          <h2>Crafted for clarity, speed, and optical polish</h2>
          <p>
            Modular on-demand architecture where disabled features inject 0 B
            and consume zero memory.
          </p>
        </div>
        <div className="bento">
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
      </section>

      <section id="themes">
        <div className="section-head">
          <span className="section-kicker">Four Themes</span>
          <h2>Click any preset to preview it live on this page</h2>
          <p>
            Automatic light/dark following with calibrated contrast for long
            coding sessions.
          </p>
        </div>
        <div className="showcase-card">
          <img
            src="/assets/screenshots/palettes.webp"
            alt="Four dark and daylight themes"
          />
        </div>
        <div className="theme-grid">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className="palette-chip"
              onClick={() => selectTheme(t.id)}
            >
              <div className="palette-bars">
                {t.swatches.map((hex) => (
                  <span key={hex} style={{ background: hex }} />
                ))}
              </div>
              <strong>{t.name}</strong>
              <small>{t.keyLabel}</small>
            </button>
          ))}
        </div>
      </section>

      <section id="showcase">
        <div className="section-head">
          <span className="section-kicker">Visual Overview</span>
          <h2>Every optical detail, rendered straight from the source</h2>
        </div>
        <div className="showcase-card">
          <img
            src="/assets/screenshots/optics.webp"
            alt="512K context vial, reasoning effort slider and Orchestrator cut crystal"
          />
          <div className="showcase-meta">
            <h3>Optical Details</h3>
            <p>
              512K context vial, starfield reasoning effort slider, and
              Orchestrator cut-crystal bar.
            </p>
          </div>
        </div>
        <div className="showcase-grid">
          <div className="showcase-card">
            <img
              src="/assets/screenshots/companions.webp"
              alt="Pixel companions tower and rainbow easter egg"
            />
            <div className="showcase-meta">
              <h3>Pixel Companions</h3>
              <p>
                Stack Clawd, the purple cat, and three mini crabs above the
                composer — complete with a rainbow easter egg.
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
                A dedicated space for everyday chats and notes, kept isolated
                from global coding settings.
              </p>
            </div>
          </div>
        </div>
        <div className="showcase-card" style={{ marginTop: 24 }}>
          <img
            src="/assets/screenshots/social-preview.png"
            alt="AG Prism Social Preview Banner"
          />
          <div className="showcase-meta">
            <h3>AG Prism v1.0.8 Brand Banner</h3>
            <p>
              Featuring the v3 sculpted Antigravity prism arch + Gemini star
              emblem.
            </p>
          </div>
        </div>
      </section>

      <section id="install">
        <div className="section-head">
          <span className="section-kicker">Quick Start</span>
          <h2>Install in seconds, uninstall cleanly</h2>
          <p>
            Preserves all user configuration, custom CSS, and wallpaper assets
            across upgrades.
          </p>
        </div>
        <div className="install-box">
          {COMMANDS.map((cmd) => (
            <div className="cmd-row" key={cmd}>
              <code>{cmd}</code>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(cmd)}
              >
                {copiedCmd === cmd ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
