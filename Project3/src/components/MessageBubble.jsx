import React from 'react';
import { Paperclip } from 'lucide-react';

export default function MessageBubble({ message }) {
  const isOutgoing = message.sender === 'me';

  return (
    <div className={`message-row ${isOutgoing ? 'is-outgoing' : 'is-incoming'}`}>
      <div className="message-group">
        <div className={`message-bubble ${isOutgoing ? 'is-outgoing' : 'is-incoming'}`}>
          {message.attachment && (
            <div className="message-attachment">
              <Paperclip size={13} />
              <span>{message.attachment}</span>
            </div>
          )}
          {message.text && <p className="message-text">{message.text}</p>}
        </div>
        <span className="message-time">{message.time}</span>
      </div>
    </div>
  );
}
