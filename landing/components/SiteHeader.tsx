'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PrismLogo from '@/components/PrismLogo';
import { GITHUB_URL, THEMES, type ThemeId } from '@/lib/site-data';

export default function SiteHeader() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<ThemeId>('obsidian');

  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme') as ThemeId | null;
    if (saved && THEMES.some((t) => t.id === saved)) {
      setTheme(saved);
    }
  }, []);

  function applyTheme(next: ThemeId) {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.dispatchEvent(new CustomEvent('ag-prism-theme', { detail: next }));
  }

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/themes', label: 'Themes' },
    { href: '/download', label: 'Download' },
    { href: '/changelog', label: 'Changelog' },
  ];

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link className="brand" href="/">
          <PrismLogo size={26} />
          <span>AG Prism</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                color: pathname === item.href ? 'var(--text)' : undefined,
              }}
            >
              {item.label}
            </Link>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>

        <div className="theme-pills" role="group" aria-label="Preview Theme">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`theme-btn${theme === t.id ? ' active' : ''}`}
              title={t.name}
              onClick={() => applyTheme(t.id)}
            >
              <span
                className="theme-swatch"
                style={{ background: t.pillGradient }}
              />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
