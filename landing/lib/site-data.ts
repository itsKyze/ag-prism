export type ThemeId = 'obsidian' | 'warm' | 'crystal' | 'alabaster';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  keyLabel: string;
  sidebarHex: string;
  canvasHex: string;
  accentHex: string;
  swatches: [string, string, string];
  pillGradient: string;
  isLight: boolean;
  notes: string;
}

export const GITHUB_REPO = 'itsKyze/ag-prism';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_URL}/releases`;
export const GITHUB_LATEST_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=8`;
export const CURRENT_VERSION = 'v1.0.8-beta.5';

export const THEMES: ThemeOption[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Dark',
    keyLabel: 'palette: "obsidian"',
    sidebarHex: '#09090B',
    canvasHex: '#0E0E11',
    accentHex: '#38BDF8',
    swatches: ['#09090b', '#0e0e11', '#38bdf8'],
    pillGradient: 'linear-gradient(135deg,#09090b,#38bdf8)',
    isLight: false,
    notes: 'Cool dark slate palette tuned for high-contrast code reading.',
  },
  {
    id: 'warm',
    name: 'Warm Charcoal',
    keyLabel: 'palette: "warm"',
    sidebarHex: '#10100F',
    canvasHex: '#141413',
    accentHex: '#FBBF24',
    swatches: ['#10100f', '#141413', '#fbbf24'],
    pillGradient: 'linear-gradient(135deg,#10100f,#fbbf24)',
    isLight: false,
    notes: 'Warm charcoal dark palette with reduced blue-light glare.',
  },
  {
    id: 'crystal',
    name: 'Daylight Crystal',
    keyLabel: 'lightPreset: "crystal"',
    sidebarHex: '#E8EEF6',
    canvasHex: '#F4F7FB',
    accentHex: '#4F46E5',
    swatches: ['#e8eef6', '#f4f7fb', '#4f46e5'],
    pillGradient: 'linear-gradient(135deg,#e8eef6,#4f46e5)',
    isLight: true,
    notes: 'Cool slate-blue sidebar paired with a bright workspace canvas.',
  },
  {
    id: 'alabaster',
    name: 'Warm Alabaster',
    keyLabel: 'lightPreset: "alabaster"',
    sidebarHex: '#EBE6DC',
    canvasHex: '#F6F4EE',
    accentHex: '#D97706',
    swatches: ['#ebe6dc', '#f6f4ee', '#d97706'],
    pillGradient: 'linear-gradient(135deg,#f6f4ee,#d97706)',
    isLight: true,
    notes: 'Warm paper-tinted daylight palette with softer contrast.',
  },
];

export const FEATURES = [
  {
    icon: 'fas fa-layer-group',
    title: 'Smoked Obsidian Surfaces',
    body: 'Unified faceted message bubbles, file-change strips, Artifact cards, graphite keycaps, and 5 accent tones across dark and daylight modes.',
  },
  {
    icon: 'fas fa-flask',
    title: '512K Context Vial & Quotas',
    body: 'A living vial beside the composer tracks real-time context usage, 5-hour & weekly quota pools, cache hit rate, and depletion forecasts.',
  },
  {
    icon: 'fas fa-sliders',
    title: 'Reasoning Effort Slider',
    body: 'A starfield slider lives directly in the model menu. Switch to Orchestrator and it transforms into a light-refracting cut-crystal bar.',
  },
  {
    icon: 'fas fa-language',
    title: 'Dual-Mode Thought Translator',
    body: 'On-demand translation for model thinking, tool summaries, and titles with Immersive or Stacked Bilingual views and OS proxy support.',
  },
  {
    icon: 'fas fa-image',
    title: 'Static & Video Wallpaper (Beta)',
    body: '100% local read-only streaming for images and MP4/WebM videos with blur/dim controls, browser-hole avoidance, and 0fps pause on blur.',
  },
  {
    icon: 'fas fa-shield-halved',
    title: 'Defense-in-Depth Security',
    body: 'Loopback-only HTTP gateway, strict CDP allowlist, 0 runtime npm dependencies, 0 innerHTML writes, and isolated local configuration.',
  },
];
