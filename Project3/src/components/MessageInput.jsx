import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, Smile, ArrowUp, X } from 'lucide-react';
import { EMOJI_LIST } from '../data/chatData';

export default function MessageInput({ onSendMessage }) {
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachmentName, setAttachmentName] = useState('');
  const pickerRef = useRef(null);
  const fileInputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed && !attachmentName) return;

    onSendMessage({
      text: trimmed,
      attachment: attachmentName || null,
    });

    setText('');
    setAttachmentName('');
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  const handleEmojiClick = (emoji) => {
    setText((prev) => prev + emoji);
    inputRef.current?.focus();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
    e.target.value = '';
  };

  return (
    <div className="composer-wrapper">
      {attachmentName && (
        <div className="composer-attachment-preview">
          <Paperclip size={14} />
          <span className="attachment-filename">{attachmentName}</span>
          <button
            type="button"
            className="attachment-remove"
            onClick={() => setAttachmentName('')}
            aria-label="Remove attachment"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <form className="composer-form" onSubmit={handleSubmit}>
        <input
          ref={fileInputRef}
          type="file"
          className="visually-hidden"
          onChange={handleFileChange}
          aria-label="Attach a file"
        />

        <button
          type="button"
          className="composer-icon-btn"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach file"
          title="Attach a file"
        >
          <Paperclip size={19} strokeWidth={1.8} />
        </button>

        <input
          ref={inputRef}
          type="text"
          className="composer-input"
          placeholder="Type something nice..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Message input"
        />

        <div className="emoji-picker-anchor" ref={pickerRef}>
          <button
            type="button"
            className={`composer-icon-btn ${showEmojiPicker ? 'is-active' : ''}`}
            onClick={() => setShowEmojiPicker((prev) => !prev)}
            aria-label="Choose an emoji"
            aria-expanded={showEmojiPicker}
            title="Add emoji"
          >
            <Smile size={19} strokeWidth={1.8} />
          </button>

          {showEmojiPicker && (
            <div className="emoji-popover" role="dialog" aria-label="Emoji picker">
              <div className="emoji-grid">
                {EMOJI_LIST.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className="emoji-option"
                    onClick={() => handleEmojiClick(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn-send"
          disabled={!text.trim() && !attachmentName}
          aria-label="Send message"
          title="Send message"
        >
          <ArrowUp size={18} strokeWidth={2.4} />
        </button>
      </form>
    </div>
  );
}
