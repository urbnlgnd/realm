/* ─── Placeholder page ───────────────────────────────────────────────────── */

.placeholder-page {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 60px 24px;
  overflow: hidden;
}

.placeholder-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  max-width: 420px;
}

.placeholder-icon {
  font-size: 56px;
  line-height: 1;
  filter: drop-shadow(0 0 24px rgba(124,92,252,0.4));
  animation: placeholderFloat 3s ease-in-out infinite;
}

@keyframes placeholderFloat {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}

.placeholder-title {
  font-size: 28px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff 0%, var(--color-primary) 55%, var(--color-signal) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
}

.placeholder-sub {
  font-size: 15px;
  color: var(--text-mid);
  line-height: 1.6;
}

.placeholder-badge {
  padding: 5px 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: 100px;
  color: var(--text-dim);
  font-size: 10px;
  letter-spacing: 1.2px;
}

/* Decorative grid */
.placeholder-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.035;
}

.placeholder-grid-line {
  position: absolute;
  background: var(--color-primary);
}

/* Horizontal lines */
.placeholder-grid-line:nth-child(odd) {
  left: 0;
  right: 0;
  height: 1px;
  top: calc(var(--i) * 14.28%);
}

/* Vertical lines */
.placeholder-grid-line:nth-child(even) {
  top: 0;
  bottom: 0;
  width: 1px;
  left: calc(var(--i) * 14.28%);
}

/* Radial glow behind content */
.placeholder-page::before {
  content: '';
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(124,92,252,0.08) 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
