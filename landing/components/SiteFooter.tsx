import React from 'react';
import Link from 'next/link';
import { GITHUB_RELEASES_URL, GITHUB_URL } from '@/lib/site-data';

export default function SiteFooter() {
  return (
    <footer>
      <div className="container footer-inner">
        <div>AG Prism · Open Source under GPL-3.0 · Built by itsKyze</div>
        <div className="footer-links">
          <Link href="/features">Features</Link>
          <Link href="/themes">Themes</Link>
          <Link href="/download">Download</Link>
          <Link href="/changelog">Changelog</Link>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
            Releases
          </a>
        </div>
      </div>
    </footer>
  );
}
