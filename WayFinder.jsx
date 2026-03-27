/* ─── Profile Page ───────────────────────────────────────────────────────── */

.profile-page {
  display: flex;
  height: 100%;
  overflow: hidden;
}

/* ══ LEFT PANEL (Discord-style) ══════════════════════════════════════════════ */

.profile-left {
  width: 280px;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--bg-border);
  overflow-y: auto;
  overflow-x: hidden;
  background: var(--bg-surface);
}

/* Banner */
.profile-banner {
  height: 100px;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
}

.profile-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.banner-gradient {
  width: 100%;
  height: 100%;
}

.banner-edit-overlay {
  position: absolute;
  inset: 0;
  background: rgba(6, 7, 15, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-base);
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.8);
  gap: 6px;
}
.profile-banner:hover .banner-edit-overlay { opacity: 1; }

/* Avatar area */
.profile-avatar-area {
  padding: 0 20px;
  margin-top: -28px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-shrink: 0;
}

.profile-avatar-ring {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-signal) 100%);
  flex-shrink: 0;
}

.profile-avatar-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.profile-live-pill {
  position: absolute;
  bottom: 2px;
  right: 2px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  background: var(--color-red);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 8px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #fff;
  border: 2px solid var(--bg-surface);
}

.profile-avatar-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
  padding-bottom: 4px;
}

/* Identity block */
.profile-identity {
  padding: 12px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
}

.profile-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.profile-gamertag {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 900;
  color: var(--text-primary);
  letter-spacing: -0.3px;
  line-height: 1;
}

.profile-verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  background: var(--color-primary-dim);
  border: 1px solid var(--color-primary-mid);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--color-primary);
}

.profile-title-badge {
  padding: 2px 8px;
  background: rgba(245, 197, 66, 0.12);
  border: 1px solid rgba(245, 197, 66, 0.3);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--color-gold);
}

.profile-handle {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dim);
  letter-spacing: 0.3px;
}

/* XP bar */
.profile-xp-block {
  padding: 0 20px;
  margin-top: 10px;
  flex-shrink: 0;
}

.profile-xp-labels {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
}

.profile-xp-label {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.7px;
}

.profile-xp-val {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-mid);
}

.profile-xp-track {
  height: 4px;
  background: var(--bg-border);
  border-radius: 2px;
  overflow: hidden;
}

.profile-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-signal));
  border-radius: 2px;
  transition: width 0.8s ease;
}

/* Stats */
.profile-stats {
  display: flex;
  align-items: stretch;
  padding: 0 20px;
  margin-top: 14px;
  gap: 1px;
  flex-shrink: 0;
}

.profile-stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 0;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: background var(--transition-fast);
}
.profile-stat:hover { background: var(--bg-elevated); }

.profile-stat-num {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
}

.profile-stat-label {
  font-family: var(--font-mono);
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-dim);
}

.profile-stat-divider {
  width: 1px;
  background: var(--bg-border);
  margin: 8px 0;
}

/* Playing now */
.profile-playing {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  margin: 12px 20px 0;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.playing-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-green);
  flex-shrink: 0;
  animation: playingPulse 2s ease-in-out infinite;
}
@keyframes playingPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(0,245,160,0.5); }
  50%       { box-shadow: 0 0 0 4px rgba(0,245,160,0); }
}

.playing-info { flex: 1; min-width: 0; }

.playing-label {
  font-family: var(--font-mono);
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-dim);
}

.playing-game {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Bio */
.profile-bio {
  padding: 12px 20px 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-mid);
  flex-shrink: 0;
}

/* Platform chips */
.profile-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 20px 0;
  flex-shrink: 0;
}

.platform-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 500;
  color: var(--text-mid);
  font-family: var(--font-mono);
  transition: var(--transition-fast);
}
.platform-chip:hover {
  border-color: var(--color-primary-mid);
  color: var(--color-primary);
}

/* Action buttons */
.profile-actions {
  display: flex;
  gap: 8px;
  padding: 16px 20px;
  flex-shrink: 0;
}
.profile-actions .btn { flex: 1; justify-content: center; }

/* Banner picker */
.banner-picker {
  padding: 12px 20px;
  border-top: 1px solid var(--bg-border);
  flex-shrink: 0;
}

.banner-picker-label {
  font-family: var(--font-mono);
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.banner-swatches {
  display: flex;
  gap: 6px;
}

.banner-swatch {
  width: 32px;
  height: 20px;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: var(--transition-fast);
}
.banner-swatch.active,
.banner-swatch:hover { border-color: #fff; transform: scale(1.1); }

/* ══ RIGHT PANEL (Instagram-style) ═══════════════════════════════════════════ */

.profile-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Inner tab bar */
.profile-tabs {
  display: flex;
  align-items: stretch;
  padding: 0 24px;
  border-bottom: 1px solid var(--bg-border);
  flex-shrink: 0;
  background: var(--bg-surface);
  overflow-x: auto;
}
.profile-tabs::-webkit-scrollbar { display: none; }

.profile-tab {
  position: relative;
  padding: 0 14px;
  height: 44px;
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  border: none;
  background: none;
  white-space: nowrap;
  transition: color var(--transition-fast);
}
.profile-tab::after {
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
  transition: all var(--transition-base);
}
.profile-tab:hover { color: var(--text-mid); }
.profile-tab.active { color: var(--text-primary); }
.profile-tab.active::after { opacity: 1; transform: scaleX(1); }

/* Tab content */
.profile-tab-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

/* ── Overview tab ── */
.overview-panel { padding: 20px 24px; }

.overview-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.filter-pills { display: flex; gap: 6px; }

.filter-pill {
  padding: 5px 14px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.6px;
  cursor: pointer;
  border: 1px solid var(--bg-border);
  background: transparent;
  color: var(--text-dim);
  transition: var(--transition-fast);
}
.filter-pill:hover { border-color: var(--color-primary-mid); color: var(--text-mid); }
.filter-pill.active {
  background: var(--color-primary-dim);
  border-color: var(--color-primary-mid);
  color: var(--color-primary);
}

.view-toggle {
  margin-left: auto;
  display: flex;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.view-btn {
  padding: 6px 10px;
  color: var(--text-dim);
  cursor: pointer;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  transition: var(--transition-fast);
}
.view-btn.active {
  background: var(--color-primary-dim);
  color: var(--color-primary);
}

/* Grid view */
.media-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
}

.media-cell {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 4px;
  cursor: pointer;
  background: var(--bg-elevated);
}

.media-cell img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--transition-slow);
}
.media-cell:hover img { transform: scale(1.06); }

.media-cell-overlay {
  position: absolute;
  inset: 0;
  background: rgba(6, 7, 15, 0.6);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-start;
  padding: 8px;
  gap: 4px;
  opacity: 0;
  transition: opacity var(--transition-base);
}
.media-cell:hover .media-cell-overlay { opacity: 1; }

.media-cell-type {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 2px 6px;
  border-radius: 3px;
  color: #fff;
}
.media-cell-type.clip  { background: var(--color-red); }
.media-cell-type.photo { background: var(--color-primary); }

.media-cell-stats {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: flex;
  gap: 8px;
}
.media-cell-stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
}

/* Feed view (list posts in profile) */
.profile-feed { display: flex; flex-direction: column; gap: 10px; }

/* ── Communities tab ── */
.communities-panel { padding: 20px 24px; display: flex; flex-direction: column; gap: 10px; }

.comm-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: border-color var(--transition-base);
}
.comm-card:hover { border-color: var(--color-primary-mid); }

.comm-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  object-fit: cover;
  background: var(--bg-elevated);
  flex-shrink: 0;
}

.comm-info { flex: 1; min-width: 0; }
.comm-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: var(--font-display);
  display: flex;
  align-items: center;
  gap: 6px;
}
.comm-verified {
  font-size: 10px;
  padding: 1px 5px;
  background: var(--color-primary-dim);
  border: 1px solid var(--color-primary-mid);
  color: var(--color-primary);
  border-radius: 3px;
  font-family: var(--font-mono);
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.comm-meta {
  font-size: 12px;
  color: var(--text-dim);
  font-family: var(--font-mono);
  margin-top: 2px;
}
.comm-online { color: var(--color-green); }

/* ── Achievements tab ── */
.achievements-panel { padding: 20px 24px; }

.ach-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}

.ach-card {
  padding: 16px;
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  overflow: hidden;
  transition: border-color var(--transition-base), transform var(--transition-base);
}
.ach-card:hover { transform: translateY(-2px); }
.ach-card.unlocked { border-color: var(--color-primary-mid); }
.ach-card.unlocked::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
}
.ach-card.locked { opacity: 0.5; }

.ach-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}
.ach-icon-wrap.legendary { background: rgba(245,197,66,0.12); }
.ach-icon-wrap.epic      { background: var(--color-primary-dim); }
.ach-icon-wrap.rare      { background: var(--color-signal-dim); }
.ach-icon-wrap.common    { background: var(--bg-elevated); }

.ach-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: var(--font-display);
}
.ach-desc { font-size: 12px; color: var(--text-dim); line-height: 1.4; }

.ach-rarity {
  font-family: var(--font-mono);
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  font-weight: 600;
}
.ach-rarity.legendary { color: var(--color-gold); }
.ach-rarity.epic      { color: var(--color-primary); }
.ach-rarity.rare      { color: var(--color-signal); }
.ach-rarity.common    { color: var(--text-dim); }

.ach-xp {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-gold);
  margin-left: auto;
}

.ach-footer { display: flex; align-items: center; }

/* ── Connections tab ── */
.connections-panel { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }

.connections-section-title {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.invite-panel {
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.invite-code-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.invite-code {
  flex: 1;
  padding: 8px 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--color-primary);
}

.invite-slots {
  display: flex;
  gap: 6px;
}

.invite-slot {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: var(--bg-border);
  transition: background var(--transition-base);
}
.invite-slot.used { background: var(--color-primary); }

.invite-label {
  font-size: 12px;
  color: var(--text-dim);
}
.invite-label strong { color: var(--color-primary); }

.platform-connections { display: flex; flex-direction: column; gap: 8px; }

.platform-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast);
}
.platform-row:hover { border-color: var(--color-primary-mid); }

.platform-logo {
  font-size: 20px;
  width: 28px;
  text-align: center;
}

.platform-name { flex: 1; font-size: 13px; font-weight: 600; color: var(--text-primary); }
.platform-status { font-size: 12px; color: var(--text-dim); font-family: var(--font-mono); }
.platform-status.connected { color: var(--color-green); }

.platform-connect-btn {
  padding: 5px 12px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
}

/* ── Customise tab ── */
.customise-panel { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }

.customise-subtabs {
  display: flex;
  gap: 2px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-md);
  padding: 3px;
  width: fit-content;
}

.customise-subtab {
  padding: 6px 16px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
  cursor: pointer;
  border: none;
  background: none;
  transition: var(--transition-fast);
  font-family: var(--font-mono);
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.5px;
}
.customise-subtab.active { background: var(--bg-card); color: var(--text-primary); }

.edit-profile-form { display: flex; flex-direction: column; gap: 14px; }

.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-dim);
}
.form-input, .form-textarea {
  padding: 9px 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-md);
  font-size: 13px;
  color: var(--text-primary);
  font-family: var(--font-body);
  transition: border-color var(--transition-base);
  outline: none;
}
.form-input:focus, .form-textarea:focus {
  border-color: var(--color-primary-mid);
  box-shadow: 0 0 0 3px var(--color-primary-dim);
}
.form-textarea { resize: vertical; min-height: 80px; }
