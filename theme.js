import './TabBar.css'

/**
 * TabBar
 * Props:
 *   tabs      string[]   — tab labels
 *   active    string     — currently active tab label
 *   onChange  fn(label)  — tab change callback
 */
export default function TabBar({ tabs = [], active, onChange }) {
  if (!tabs.length) return null

  return (
    <nav className="tabbar" role="tablist">
      {tabs.map(tab => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === tab}
          className={`tabbar-tab label-mono ${active === tab ? 'tabbar-tab--active' : ''}`}
          onClick={() => onChange?.(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  )
}
