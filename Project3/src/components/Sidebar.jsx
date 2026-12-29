import React from 'react';
import { Home, MessageSquare, Users, Settings, Pencil } from 'lucide-react';
import { getInitials } from './ProfilePanel';

const STATUS_CLASS_MAP = {
  Online: 'is-online',
  Away: 'is-away',
  Busy: 'is-busy',
  Offline: 'is-offline',
};

export default function Sidebar({
  activeTab,
  onSelectTab,
  totalUnread,
  onOpenSettings,
  onGoHome,
  userProfile,
  onOpenProfile,
}) {
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      badge: false,
    },
    {
      id: 'chats',
      label: 'Chats',
      icon: MessageSquare,
      badge: totalUnread > 0,
    },
    {
      id: 'contacts',
      label: 'Contacts',
      icon: Users,
      badge: false,
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      badge: false,
    },
  ];

  const handleNavClick = (id) => {
    if (id === 'home') {
      onGoHome();
    } else if (id === 'settings') {
      onOpenSettings();
    } else {
      onSelectTab(id);
    }
  };

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      {/* Brand Logo (click to return Home) */}
      <button
        type="button"
        className="sidebar-brand"
        onClick={onGoHome}
        title="Back to HeyThere. Home"
      >
        <div className="brand-wordmark">
          <span className="brand-hey">Hey</span>
          <span className="brand-there">There.</span>
        </div>
        <span className="brand-tagline">Good conversations start here.</span>
      </button>

      {/* Navigation Icons */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-nav-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
            >
              <span className="sidebar-icon-wrap">
                <Icon size={20} strokeWidth={1.8} />
                {item.badge && (
                  <span
                    className="sidebar-unread-dot"
                    aria-label={`${totalUnread} unread messages`}
                  />
                )}
              </span>
              <span className="sidebar-nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Current User Profile (Clickable to open My Profile) */}
      <div className="sidebar-footer">
        <button
          type="button"
          className="user-profile-pill"
          onClick={onOpenProfile}
          title="Edit My Profile"
          aria-label="Open My Profile"
        >
          <div
            className="avatar avatar-sm"
            style={{
              backgroundColor: '#F5F1FF',
              color: '#6C3CE1',
            }}
          >
            {userProfile.avatar ? (
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="avatar-img"
              />
            ) : (
              getInitials(userProfile.name)
            )}
            <span
              className={`status-dot ${STATUS_CLASS_MAP[userProfile.status] || 'is-online'}`}
              aria-label={userProfile.status}
            />
          </div>
          <div className="user-profile-meta">
            <span className="user-profile-name">
              {userProfile.name || 'Your Name'}
              <Pencil size={11} className="user-profile-edit-icon" aria-hidden="true" />
            </span>
            <span className="user-profile-status">{userProfile.status}</span>
          </div>
        </button>
      </div>
    </aside>
  );
}
