/* ─── AppShell ───────────────────────────────────────────────────────────── */

.shell {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background: var(--bg-base);
}

.shell-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Scrollable content area */
.shell-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

/* Subtle noise texture overlay for depth */
.shell::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.6;
}

/* Ambient glow — top left */
.shell::after {
  content: '';
  position: fixed;
  top: -200px;
  left: 60px;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle,
    rgba(124,92,252,0.06) 0%,
    transparent 70%
  );
  pointer-events: none;
  z-index: 0;
}
