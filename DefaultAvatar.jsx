/* ─── ComposeBar ─────────────────────────────────────────────────────────── */

.compose {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
}

.compose--focused {
  border-color: var(--color-primary-mid);
  box-shadow: 0 0 0 1px var(--color-primary-dim);
}

.compose-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.compose-input-wrap {
  flex: 1;
}

.compose-input {
  width: 100%;
  resize: none;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-primary);
  background: transparent;
  padding: 6px 0;
  transition: var(--transition-base);
}

.compose-input::placeholder { color: var(--text-dim); }

.compose-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--bg-border);
}

.compose-tools {
  display: flex;
  gap: 4px;
}

.compose-tool-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-dim);
  transition: var(--transition-fast);
}
.compose-tool-btn:hover {
  background: var(--bg-elevated);
  color: var(--color-primary);
}

.compose-submit {
  padding: 7px 16px;
  font-size: 13px;
}
.compose-submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
