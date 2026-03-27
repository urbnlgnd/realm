import { useState } from 'react'
import DefaultAvatar from '../components/DefaultAvatar.jsx'
import { IconSearch, IconBell, IconVideo, IconChevronLeft } from '../lib/icons.jsx'
import { CURRENT_USER } from '../lib/constants.js'
import './Header.css'

/**
 * Header
 * Props:
 *   dockCollapsed  bool     — is the dock currently collapsed?
 *   isLive         bool     — is current user streaming?
 *   onGoLive       fn       — go live button handler
 *   section        string   — current section (for breadcrumb/title)
 */
export default function Header({ dockCollapsed, isLive, onGoLive, section }) {
  const [searchVal, setSearchVal] = useState('')
  const [notifCount] = useState(3)

  const sectionTitle = {
    feed:        'Feed',
    ai:          'WayFinder',
    communities: 'Spaces',
    profile:     'Profile',
    lb:          'Leaderboards',
    stage:       'Realm Live',
    safety:      'Safety Centre',
    dm:          'Messages',
    settings:    'Settings',
    admin:       'Admin',
    parent:      'Parent Dashboard',
  }[section] ?? 'Realm'

  return (
    <header className="header">
      {/* Left: section title */}
      <div className="header-left">
        <h1 className="header-title font-display">{sectionTitle}</h1>
      </div>

      {/* Center: search */}
      <div className="header-search-wrap">
        <div className="header-search">
          <IconSearch size={14} />
          <input
            className="header-search-input"
            type="text"
            placeholder="Search Realm..."
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
        </div>
      </div>

      {/* Right: actions */}
      <div className="header-right">
        {/* Go Live */}
        <button
          className={`btn ${isLive ? 'btn-signal header-live-active' : 'btn-primary'} header-go-live`}
          onClick={onGoLive}
        >
          <IconVideo size={14} />
          {isLive ? 'Live' : 'Go Live'}
          {isLive && <span className="header-live-dot" />}
        </button>

        {/* Notifications */}
        <button className="header-icon-btn" aria-label="Notifications">
          <IconBell size={18} />
          {notifCount > 0 && (
            <span className="header-notif-badge">{notifCount}</span>
          )}
        </button>

        {/* Avatar */}
        <button className="header-avatar-btn" aria-label="Profile">
          <DefaultAvatar size={30} />
        </button>
      </div>
    </header>
  )
}
