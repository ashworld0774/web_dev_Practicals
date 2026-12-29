import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function NewChatModal({
  isOpen,
  onClose,
  contacts,
  existingContactIds,
  onSelectContact,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-chat-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="new-chat-title" className="modal-title">
              New <span className="modal-title-hand">conversation</span>
            </h2>
            <p className="modal-subtitle">
              Pick someone from your team to start chatting.
            </p>
          </div>
          <button
            type="button"
            className="btn-icon-minimal"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-contact-list">
          {contacts.map((contact) => {
            const hasChat = existingContactIds.includes(contact.id);
            return (
              <button
                key={contact.id}
                type="button"
                className="modal-contact-row"
                onClick={() => onSelectContact(contact.id)}
              >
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
                <div className="modal-contact-info">
                  <span className="conversation-name">{contact.name}</span>
                  <span className="directory-role">{contact.role}</span>
                </div>
                <span className="modal-contact-action">
                  {hasChat ? 'Open' : 'Start'}
                  <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
