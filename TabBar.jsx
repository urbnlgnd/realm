/* ─── Header ─────────────────────────────────────────────────────────────── */

.header {
  height: var(--header-height);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--bg-border);
  flex-shrink: 0;
  position: sticky;
  top: 0;
  z-index: 20;
}

/* Left */
.header-left {
  flex-shrink: 0;
}

.header-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}

/* Search */
.header-search-wrap {
  flex: 1;
  max-width: 380px;
  margin: 0 auto;
}

.header-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  height: 34px;
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-xl);
  color: var(--text-dim);
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
}
.header-search:focus-within {
  border-color: var(--color-primary-mid);
  box-shadow: 0 0 0 3px var(--color-primary-dim);
  color: var(--text-mid);
}

.header-search-input {
  flex: 1;
  font-size: 13px;
  color: var(--text-primary);
}
.header-search-input::placeholder { color: var(--text-dim); }

/* Right */
.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  flex-shrink: 0;
}

/* Go Live button */
.header-go-live {
  padding: 6px 14px;
  font-size: 12px;
  gap: 5px;
}

.header-live-active {
  position: relative;
}

.header-live-dot {
  width: 6px;
  height: 6px;
  background: #fff;
  border-radius: 50%;
  animation: livePulse 1.4s ease-in-out infinite;
}

/* Icon buttons */
.header-icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  color: var(--text-mid);
  transition: var(--transition-fast);
}
.header-icon-btn:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.header-notif-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
}

/* Avatar button */
.header-avatar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: box-shadow var(--transition-fast);
}
.header-avatar-btn:hover {
  box-shadow: 0 0 0 2px var(--color-primary);
}
