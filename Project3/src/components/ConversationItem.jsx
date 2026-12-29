import React from 'react';

export default function ConversationItem({
  conversation,
  contact,
  isSelected,
  onSelect,
}) {
  const messages = conversation.messages || [];
  const lastMessage = messages[messages.length - 1];
  const previewText = lastMessage
    ? (lastMessage.sender === 'me' ? `You: ${lastMessage.text}` : lastMessage.text)
    : 'Start a conversation...';
  const lastTime = lastMessage ? lastMessage.time : 'New';

  return (
    <button
      type="button"
      className={`conversation-item ${isSelected ? 'is-selected' : ''}`}
      onClick={() => onSelect(conversation.id)}
      aria-current={isSelected ? 'true' : undefined}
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
          title={contact.online ? 'Online' : contact.lastSeen}
        />
      </div>

      <div className="conversation-body">
        <div className="conversation-top">
          <span className="conversation-name">{contact.name}</span>
          <span className="conversation-time">{lastTime}</span>
        </div>

        <div className="conversation-bottom">
          <p className="conversation-preview">{previewText}</p>
          {conversation.unreadCount > 0 && (
            <span
              className="unread-dot"
              title={`${conversation.unreadCount} unread`}
              aria-label={`${conversation.unreadCount} unread messages`}
            />
          )}
        </div>
      </div>
    </button>
  );
}
