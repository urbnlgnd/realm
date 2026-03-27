/* ─── TabBar ─────────────────────────────────────────────────────────────── */

.tabbar {
  height: var(--tabbar-height);
  display: flex;
  align-items: stretch;
  gap: 2px;
  padding: 0 20px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--bg-border);
  flex-shrink: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.tabbar::-webkit-scrollbar { display: none; }

.tabbar-tab {
  position: relative;
  padding: 0 14px;
  color: var(--text-dim);
  font-size: 11px;
  letter-spacing: 0.8px;
  transition: color var(--transition-fast);
  white-space: nowrap;
  border-radius: 0;
}

.tabbar-tab::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 14px;
  right: 14px;
  height: 2px;
  background: var(--color-primary);
  border-radius: 1px 1px 0 0;
  opacity: 0;
  transform: scaleX(0);
  transition: opacity var(--transition-base), transform var(--transition-base);
}

.tabbar-tab:hover {
  color: var(--text-mid);
}

.tabbar-tab--active {
  color: var(--text-primary);
}
.tabbar-tab--active::after {
  opacity: 1;
  transform: scaleX(1);
}
