'use client';

import React from 'react';
import { THEMES, type ThemeId } from '@/lib/site-data';

export default function ThemesPage() {
  function applyTheme(id: ThemeId) {
    document.documentElement.setAttribute('data-theme', id);
    window.dispatchEvent(new CustomEvent('ag-prism-theme', { detail: id }));
  }

  return (
    <main className="container" style={{ paddingTop: 48 }}>
      <section>
        <div className="section-head">
          <span className="section-kicker">Theme Studio</span>
          <h1>Four dark &amp; daylight themes</h1>
          <p>
            Click any theme card below to immediately switch the live site
            palette and inspect its exact sidebar, canvas, and accent tokens.
          </p>
        </div>

        <div className="showcase-card">
          <img
            src="/assets/screenshots/palettes.webp"
            alt="AG Prism 4 themes preview"
          />
        </div>

        <div className="showcase-grid" style={{ marginTop: 24 }}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className="palette-chip"
              onClick={() => applyTheme(t.id)}
              style={{ padding: 24 }}
            >
              <div className="palette-bars" style={{ height: 40, marginBottom: 14 }}>
                <span style={{ background: t.sidebarHex }} />
                <span style={{ background: t.canvasHex }} />
                <span style={{ background: t.accentHex }} />
              </div>
              <strong style={{ fontSize: 18 }}>{t.name}</strong>
              <small style={{ marginTop: 6 }}>{t.keyLabel}</small>
              <p
                style={{
                  margin: '10px 0 0',
                  color: 'var(--text-muted)',
                  fontSize: 13.5,
                }}
              >
                {t.notes}
              </p>
              <p
                style={{
                  margin: '10px 0 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--text-subtle)',
                }}
              >
                Sidebar: {t.sidebarHex} · Canvas: {t.canvasHex} · Accent:{' '}
                {t.accentHex}
              </p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
