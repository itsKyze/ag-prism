'use client';

import React, { useEffect, useState } from 'react';
import {
  CURRENT_VERSION,
  GITHUB_RELEASES_API,
  GITHUB_RELEASES_URL,
} from '@/lib/site-data';

interface ReleaseItem {
  id: number;
  tag_name: string;
  name: string;
  published_at: string;
  html_url: string;
  body?: string;
}

export default function ChangelogPage() {
  const [releases, setReleases] = useState<ReleaseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(GITHUB_RELEASES_API)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: unknown) => {
        if (Array.isArray(data)) setReleases(data as ReleaseItem[]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container" style={{ paddingTop: 48 }}>
      <section>
        <div className="section-head">
          <span className="section-kicker">GitHub Releases</span>
          <h1>Changelog</h1>
          <p>
            Pulled live from GitHub Releases for{' '}
            <code>itsKyze/ag-prism</code>.
          </p>
        </div>

        {loading ? (
          <div className="card">Loading releases from GitHub...</div>
        ) : releases.length > 0 ? (
          <div style={{ display: 'grid', gap: 16 }}>
            {releases.map((rel) => (
              <article className="card" key={rel.id}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <h3 style={{ margin: 0 }}>
                    {rel.name || rel.tag_name}{' '}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: 'var(--accent-1)',
                        marginLeft: 6,
                      }}
                    >
                      {rel.tag_name}
                    </span>
                  </h3>
                  <a
                    href={rel.html_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: 12.5,
                      textDecoration: 'none',
                    }}
                  >
                    {new Date(rel.published_at).toLocaleDateString()} ↗
                  </a>
                </div>
                <p style={{ whiteSpace: 'pre-line' }}>
                  {(rel.body || 'No release notes provided.').slice(0, 600)}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <article className="card">
            <h3>{CURRENT_VERSION}</h3>
            <p>
              Updated to the sculpted v3 Antigravity prism arch + Gemini star
              emblem, refreshed social preview banner, and optical UI polish.
            </p>
            <div style={{ marginTop: 16 }}>
              <a
                className="btn btn-secondary"
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noreferrer"
              >
                Open GitHub Releases
              </a>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}
