/* ─── Dock ───────────────────────────────────────────────────────────────── */

.dock {
  width: var(--dock-width);
  min-width: var(--dock-width);
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-right: 1px solid var(--bg-border);
  padding: 12px 10px;
  transition: width var(--transition-slow), min-width var(--transition-slow);
  overflow: hidden;
  position: relative;
  z-index: 30;
}

.dock--collapsed {
  width: var(--dock-collapsed-width);
  min-width: var(--dock-collapsed-width);
}

/* ── Logo ── */
.dock-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 6px 16px;
  border-bottom: 1px solid var(--bg-border);
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
}

.dock-wordmark {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: 2px;
}

/* ── Nav ── */
.dock-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dock-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 10px;
  border-radius: var(--radius-md);
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 500;
  transition: color var(--transition-fast), background var(--transition-fast);
  white-space: nowrap;
  position: relative;
  overflow: hidden;
}

.dock-item:hover {
  background: var(--bg-elevated);
  color: var(--text-mid);
}

.dock-item--active {
  background: var(--color-primary-dim);
  color: var(--text-primary);
}

.dock-item--active .dock-item-icon {
  color: var(--color-primary);
  filter: drop-shadow(0 0 6px rgba(124,92,252,0.6));
}

.dock--collapsed .dock-item {
  justify-content: center;
  padding: 10px;
}

.dock-item-icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  position: relative;
}

.dock-item-label {
  flex: 1;
}

.dock-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 100px;
  background: var(--color-primary);
  color: #fff;
  margin-left: auto;
}

.dock-live-dot {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 7px;
  height: 7px;
  background: var(--color-red);
  border-radius: 50%;
  border: 1.5px solid var(--bg-surface);
  animation: livePulse 1.4s ease-in-out infinite;
}

/* ── Spacer ── */
.dock-spacer { flex: 1; }

/* ── User strip ── */
.dock-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
  margin-bottom: 4px;
  overflow: hidden;
  white-space: nowrap;
}
.dock-user:hover { background: var(--bg-elevated); }

.dock--collapsed .dock-user {
  justify-content: center;
  padding: 10px;
}

.dock-user-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dock-user-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-display);
}

.dock-user-xp {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dock-xp-bar {
  flex: 1;
  height: 3px;
  background: var(--bg-border);
  border-radius: 2px;
  overflow: hidden;
}

.dock-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-signal));
  border-radius: 2px;
  transition: width 0.6s ease;
}

.dock-user-level {
  font-size: 9px;
  color: var(--text-dim);
  flex-shrink: 0;
}

/* ── Collapse toggle ── */
.dock-collapse-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  color: var(--text-dim);
  font-size: 11px;
  transition: var(--transition-fast);
}
.dock-collapse-btn:hover {
  background: var(--bg-elevated);
  color: var(--text-mid);
}

.dock-collapse-icon {
  display: flex;
  align-items: center;
  transition: transform var(--transition-slow);
}
.dock-collapse-icon--flip {
  transform: rotate(180deg);
}
