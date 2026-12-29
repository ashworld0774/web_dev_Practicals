import React, { useEffect, useRef } from 'react';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { SpeechBubbleDoodle, EmptyStateDoodle } from './Illustrations';

export default function ChatWindow({
  conversation,
  contact,
  isTyping,
  autoReplyEnabled,
  onToggleAutoReply,
  onSendMessage,
  onClearChat,
  onBackMobile,
  isVisibleOnMobile,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.id, conversation?.messages?.length, isTyping]);

  if (!conversation || !contact) {
    return (
      <main
        className={`chat-window is-empty ${isVisibleOnMobile ? 'mobile-visible' : ''}`}
      >
        <div className="chat-empty-center">
          <EmptyStateDoodle />
          <h2 className="welcome-heading">
            Hey, let&apos;s <span className="welcome-hand">talk.</span>
          </h2>
          <p className="chat-empty-text">
            Select a conversation from the left or start a new chat to begin messaging.
          </p>
        </div>
      </main>
    );
  }

  const messages = conversation.messages || [];

  return (
    <main
      className={`chat-window ${isVisibleOnMobile ? 'mobile-visible' : ''}`}
      aria-label={`Chat with ${contact.name}`}
    >
      <ChatHeader
        contact={contact}
        onBack={onBackMobile}
        onClearChat={onClearChat}
        autoReplyEnabled={autoReplyEnabled}
        onToggleAutoReply={onToggleAutoReply}
      />

      <div className="chat-messages-area">
        {/* Editorial Welcome Accent */}
        <div className="chat-welcome-banner">
          <SpeechBubbleDoodle className="welcome-doodle" />
          <div className="welcome-copy">
            <p className="welcome-heading">
              Hey, let&apos;s <span className="welcome-hand">talk.</span>
            </p>
            <p className="welcome-subtext">
              This is the beginning of your conversation with {contact.name}.
            </p>
          </div>
        </div>

        {/* Date Separator */}
        {messages.length > 0 && (
          <div className="date-separator">
            <span>{conversation.dateLabel || 'Today'}</span>
          </div>
        )}

        {/* Messages */}
        <div className="messages-stack">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {isTyping && (
            <div className="message-row is-incoming">
              <div className="typing-indicator" aria-label={`${contact.name} is typing`}>
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <MessageInput onSendMessage={onSendMessage} />
    </main>
  );
}
