'use client';

import React, { useEffect, useState } from 'react';
import PrismLogo from '@/components/PrismLogo';
import {
  CURRENT_VERSION,
  GITHUB_LATEST_API,
  GITHUB_RELEASES_URL,
  GITHUB_URL,
} from '@/lib/site-data';

type DetectedOs = 'windows' | 'mac' | 'linux' | null;

interface ReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface ReleaseInfo {
  tag_name: string;
  html_url: string;
  published_at: string;
  assets: ReleaseAsset[];
}

function detectClientOs(): DetectedOs {
  if (typeof navigator === 'undefined') return null;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = `${nav.userAgentData?.platform ?? ''} ${navigator.userAgent}`.toLowerCase();
  if (p.includes('win')) return 'windows';
  if (p.includes('mac')) return 'mac';
  if (p.includes('linux') || p.includes('x11')) return 'linux';
  return null;
}

function formatSize(bytes: number): string {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DownloadPage() {
  const [mine, setMine] = useState<DetectedOs>(null);
  const [release, setRelease] = useState<ReleaseInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    setMine(detectClientOs());
    fetch(GITHUB_LATEST_API)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ReleaseInfo | null) => {
        if (data && data.tag_name) setRelease(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const winAsset = release?.assets?.find((a) => /\.exe$/i.test(a.name)) ?? null;
  const macAsset =
    release?.assets?.find((a) => /\.(dmg|pkg|zip)$/i.test(a.name)) ?? null;
  const versionLabel = release?.tag_name ?? CURRENT_VERSION;

  const tiles: {
    os: Exclude<DetectedOs, null>;
    name: string;
    icon: string;
    note: string;
    file: ReleaseAsset | null;
    ctaFallback: string;
    href: string;
  }[] = [
    {
      os: 'windows',
      name: 'Windows',
      icon: 'fab fa-windows',
      note: 'Windows 10 and 11, 64-bit installer',
      file: winAsset,
      ctaFallback: 'Open GitHub Releases',
      href: winAsset?.browser_download_url ?? GITHUB_RELEASES_URL,
    },
    {
      os: 'mac',
      name: 'macOS',
      icon: 'fab fa-apple',
      note: 'Universal (Apple silicon & Intel)',
      file: macAsset,
      ctaFallback: 'Open GitHub Releases',
      href: macAsset?.browser_download_url ?? GITHUB_RELEASES_URL,
    },
    {
      os: 'linux',
      name: 'Linux / Source',
      icon: 'fab fa-linux',
      note: 'Node.js 22+ CLI install & sync',
      file: null,
      ctaFallback: 'View source on GitHub',
      href: GITHUB_URL,
    },
  ];

  async function handleCopy(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd((cur) => (cur === cmd ? null : cur)), 1400);
    } catch {
      // Clipboard unavailable
    }
  }

  const cliSteps = [
    'git clone https://github.com/itsKyze/ag-prism.git',
    'cd ag-prism && npm run install:plugin',
    'node tools/install-plugin.cjs --status',
  ];

  return (
    <main className="container">
      <section className="dl-hero">
        <span className="dl-orb" aria-hidden="true" />
        <PrismLogo size={78} className="dl-logo" />
        <h1>Get AG Prism</h1>
        <p className="dl-lede">
          Free and open source under GPL-3.0, with no account needed. Fetched
          directly from GitHub Releases.
          <span className="dl-ver">
            {loading ? 'Checking…' : versionLabel}
          </span>
        </p>
      </section>

      <div className="os-grid">
        {tiles.map((t) => (
          <a
            key={t.os}
            className={`os-tile${mine === t.os ? ' mine' : ''}`}
            href={t.href}
            target="_blank"
            rel="noreferrer"
          >
            {mine === t.os && <span className="os-badge">Your computer</span>}
            <span className="os-glyph">
              <i className={t.icon} aria-hidden="true" />
            </span>
            <strong>{t.name}</strong>
            <span className="os-note">{t.note}</span>
            <span className="os-cta">
              <i
                className={
                  t.os === 'linux' ? 'fas fa-terminal' : 'fas fa-download'
                }
                aria-hidden="true"
              />
              {t.file
                ? `Download · ${formatSize(t.file.size)}`
                : t.ctaFallback}
            </span>
          </a>
        ))}
      </div>

      <section style={{ paddingTop: 12 }}>
        <div className="section-head">
          <span className="section-kicker">Install via CLI</span>
          <h2>Quick source setup</h2>
          <p>
            Automatically preserves your configuration, custom CSS, and
            wallpaper assets across every upgrade.
          </p>
        </div>
        <div className="install-box">
          {cliSteps.map((cmd) => (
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
