import React from 'react';
import './EmptyChatState.css';

export default function EmptyChatState() {
  return (
    <main className="empty-chat-state" aria-label="No conversation selected">
      <div className="empty-chat-inner">
        {/* Small hand-drawn line-art illustration: two overlapping speech bubbles + sparkle */}
        <svg
          className="empty-chat-doodle"
          width="112"
          height="92"
          viewBox="0 0 112 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Back bubble (light lavender fill) */}
          <path
            d="M42 22C42 16.4772 46.4772 12 52 12H86C91.5228 12 96 16.4772 96 22V44C96 49.5228 91.5228 54 86 54H78L84 63L69 54H52C46.4772 54 42 49.5228 42 44V22Z"
            fill="#F5F1FF"
            stroke="#191919"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Front bubble (white fill, black outline) */}
          <path
            d="M16 36C16 30.4772 20.4772 26 26 26H64C69.5228 26 74 30.4772 74 36V58C74 63.5228 69.5228 68 64 68H37L25 78V68H26C20.4772 68 16 63.5228 16 58V36Z"
            fill="#FFFFFF"
            stroke="#191919"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Friendly dots inside front bubble */}
          <circle cx="35" cy="47" r="2.6" fill="#6C3CE1" />
          <circle cx="45" cy="47" r="2.6" fill="#FF6548" />
          <circle cx="55" cy="47" r="2.6" fill="#191919" />

          {/* Tiny orange sparkle */}
          <path
            d="M98 62C98.3 66.2 100.3 68.2 104.5 68.5C100.3 68.8 98.3 70.8 98 75C97.7 70.8 95.7 68.8 91.5 68.5C95.7 68.2 97.7 66.2 98 62Z"
            stroke="#FF6548"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle curved line */}
          <path
            d="M12 18C16 14 21 13 26 15"
            stroke="#6C3CE1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        <span className="empty-chat-hand">Hey there!</span>
        <h2 className="empty-chat-heading">Let&apos;s start talking.</h2>
        <p className="empty-chat-subtitle">
          Choose a conversation from the left and make someone&apos;s day a little brighter.
        </p>
        <span className="empty-chat-footer">Good conversations start here.</span>
      </div>
    </main>
  );
}
