/* ─── Deep Signal Design System ──────────────────────────────────────────── */

:root {
  /* Background layers */
  --bg-base:     #06070f;
  --bg-surface:  #0a0c18;
  --bg-card:     #0e1020;
  --bg-elevated: #131628;
  --bg-border:   #1c2040;

  /* Brand */
  --color-primary:     #7c5cfc;
  --color-primary-dim: rgba(124, 92, 252, 0.12);
  --color-primary-mid: rgba(124, 92, 252, 0.30);
  --color-signal:      #00e5ff;
  --color-signal-dim:  rgba(0, 229, 255, 0.12);
  --color-green:       #00f5a0;
  --color-gold:        #f5c542;
  --color-red:         #ff4060;
  --color-orange:      #ff8c42;

  /* Text */
  --text-primary: #e8eaf6;
  --text-mid:     #9ba3cc;
  --text-dim:     #6b7299;

  /* Typography */
  --font-display: 'Syne', sans-serif;
  --font-body:    'Plus Jakarta Sans', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  /* Layout */
  --dock-width:           220px;
  --dock-collapsed-width: 64px;
  --header-height:        56px;
  --tabbar-height:        40px;

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;

  /* Transitions */
  --transition-fast: 120ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 320ms ease;
}

/* ─── Reset ──────────────────────────────────────────────────────────────── */

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  height: 100%;
}

body {
  background: var(--bg-base);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow: hidden;
}

button, input, textarea, select {
  font-family: var(--font-body);
}

button { cursor: pointer; border: none; background: none; color: inherit; }
input, textarea { outline: none; border: none; background: none; color: inherit; }
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }

/* ─── Scrollbar ───────────────────────────────────────────────────────────── */

::-webkit-scrollbar             { width: 3px; height: 3px; }
::-webkit-scrollbar-track       { background: transparent; }
::-webkit-scrollbar-thumb       { background: var(--bg-border); border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-primary-mid); }

/* ─── Typography utilities ───────────────────────────────────────────────── */

.font-display { font-family: var(--font-display); }
.font-mono    { font-family: var(--font-mono); }

.gradient-text {
  background: linear-gradient(135deg, #fff 0%, var(--color-primary) 55%, var(--color-signal) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.label-mono {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.8px;
  text-transform: uppercase;
}

/* ─── Button primitives ──────────────────────────────────────────────────── */

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 600;
  transition: var(--transition-base);
  white-space: nowrap;
}

.btn-primary {
  background: linear-gradient(135deg, var(--color-primary) 0%, #6040e8 100%);
  color: #fff;
  box-shadow: 0 0 20px rgba(124, 92, 252, 0.35);
}
.btn-primary:hover {
  box-shadow: 0 0 28px rgba(124, 92, 252, 0.55);
  transform: translateY(-1px);
}

.btn-signal {
  background: linear-gradient(135deg, var(--color-signal) 0%, #00a8c8 100%);
  color: var(--bg-base);
  font-weight: 700;
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.30);
}
.btn-signal:hover {
  box-shadow: 0 0 28px rgba(0, 229, 255, 0.50);
  transform: translateY(-1px);
}

.btn-ghost {
  background: var(--bg-elevated);
  color: var(--text-mid);
  border: 1px solid var(--bg-border);
}
.btn-ghost:hover {
  border-color: var(--color-primary-mid);
  color: var(--text-primary);
}

/* ─── Card primitive ─────────────────────────────────────────────────────── */

.card {
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-lg);
  transition: border-color var(--transition-base);
}
.card:hover { border-color: var(--color-primary-mid); }

/* ─── Live badge ─────────────────────────────────────────────────────────── */

.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px 2px 6px;
  background: var(--color-red);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #fff;
}
.live-badge::before {
  content: '';
  width: 6px;
  height: 6px;
  background: #fff;
  border-radius: 50%;
  animation: livePulse 1.4s ease-in-out infinite;
}
@keyframes livePulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.7); }
}

/* ─── Pill / Chip ─────────────────────────────────────────────────────────── */

.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-mid);
}

/* ─── Avatar ─────────────────────────────────────────────────────────────── */

.avatar {
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--bg-elevated);
}

/* ─── Divider ─────────────────────────────────────────────────────────────── */

.divider {
  height: 1px;
  background: var(--bg-border);
  border: none;
}
