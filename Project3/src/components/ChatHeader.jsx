import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, MoreVertical, Trash2, Sparkles } from 'lucide-react';

export default function ChatHeader({
  contact,
  onBack,
  onClearChat,
  autoReplyEnabled,
  onToggleAutoReply,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <button
          type="button"
          className="btn-back-mobile"
          onClick={onBack}
          aria-label="Back to conversations"
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </button>

        <div
          className="avatar avatar-md"
          style={{
            backgroundColor: contact.avatarBg,
            color: contact.avatarColor,
          }}
        >
          {contact.initials}
          <span
            className={`status-dot ${contact.online ? 'is-online' : 'is-offline'}`}
          />
        </div>

        <div className="chat-header-info">
          <h2 className="chat-contact-name">{contact.name}</h2>
          <div className="chat-contact-status">
            <span
              className={`header-status-dot ${contact.online ? 'is-online' : 'is-offline'}`}
            />
            <span>{contact.online ? 'Online' : contact.lastSeen}</span>
            {autoReplyEnabled && (
              <span className="demo-badge" title="Simulated replies are active">
                Demo auto-reply
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="chat-header-actions" ref={menuRef}>
        <button
          type="button"
          className="btn-icon-minimal"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Conversation options"
          aria-expanded={menuOpen}
        >
          <MoreVertical size={19} strokeWidth={1.9} />
        </button>

        {menuOpen && (
          <div className="header-dropdown" role="menu">
            <button
              type="button"
              className="dropdown-item"
              role="menuitem"
              onClick={() => {
                onToggleAutoReply();
                setMenuOpen(false);
              }}
            >
              <Sparkles size={15} />
              <span>
                {autoReplyEnabled ? 'Disable demo auto-reply' : 'Enable demo auto-reply'}
              </span>
            </button>
            <button
              type="button"
              className="dropdown-item is-danger"
              role="menuitem"
              onClick={() => {
                onClearChat();
                setMenuOpen(false);
              }}
            >
              <Trash2 size={15} />
              <span>Clear messages</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
