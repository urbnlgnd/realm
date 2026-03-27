/* ─── Feed page ──────────────────────────────────────────────────────────── */

.feed-page {
  display: flex;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 24px 48px;
  min-height: 100%;
  align-items: flex-start;
}

/* ── Main column ── */
.feed-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ── Card list ── */
.feed-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ── Empty state ── */
.feed-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 48px 24px;
  text-align: center;
}

.feed-empty-icon {
  font-size: 40px;
  line-height: 1;
  filter: grayscale(0.4);
}

.feed-empty-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: var(--font-display);
}

.feed-empty-sub {
  font-size: 13px;
  color: var(--text-dim);
  max-width: 260px;
}

/* ── Sidebar ── */
.feed-sidebar {
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: sticky;
  top: 24px;
}

/* ── Sidebar panels ── */
.sidebar-panel {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar-panel-title {
  color: var(--text-dim);
  font-size: 10px;
  letter-spacing: 1px;
}

/* Trending list */
.trending-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trending-item {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: var(--radius-sm);
  transition: background var(--transition-fast);
}
.trending-item:hover { background: var(--bg-elevated); }

.trending-rank {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dim);
  width: 14px;
  flex-shrink: 0;
  text-align: right;
}

.trending-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.trending-tag {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.trending-count {
  font-size: 11px;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

/* Suggested Spaces */
.suggested-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.suggested-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.suggested-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.suggested-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.suggested-meta {
  font-size: 11px;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

.suggested-btn {
  padding: 5px 12px;
  font-size: 12px;
  flex-shrink: 0;
}

.suggested-joined {
  color: var(--text-dim) !important;
  font-size: 11px;
}

/* ── Responsive: hide sidebar on narrow viewports ── */
@media (max-width: 900px) {
  .feed-sidebar { display: none; }
  .feed-page    { padding: 16px; }
}
