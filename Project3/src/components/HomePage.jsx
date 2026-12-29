import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import './HomePage.css';

export default function HomePage({ onEnterChat }) {
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!aboutOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setAboutOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [aboutOpen]);

  return (
    <div className="home-page">
      <Navbar
        onOpenChat={onEnterChat}
        onOpenAbout={() => setAboutOpen(true)}
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="home-main">
        <HeroSection onStartChatting={onEnterChat} />
      </main>

      {/* Clean Minimal About Modal */}
      {aboutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setAboutOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 id="about-modal-title" className="modal-title">
                  About <span className="modal-title-hand">HeyThere.</span>
                </h2>
                <p className="modal-subtitle">
                  A minimalist React chat module designed for clarity and warmth.
                </p>
              </div>
              <button
                type="button"
                className="btn-icon-minimal"
                onClick={() => setAboutOpen(false)}
                aria-label="Close about dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="about-modal-body">
              <div className="about-feature-row">
                <span className="about-icon-box is-purple">
                  <MessageCircle size={17} />
                </span>
                <div>
                  <h3>Clean Three-Pane Chat</h3>
                  <p>
                    Switch conversations, search contacts, send messages with emojis, and start new chats effortlessly.
                  </p>
                </div>
              </div>

              <div className="about-feature-row">
                <span className="about-icon-box is-orange">
                  <Sparkles size={17} />
                </span>
                <div>
                  <h3>Editorial Personality</h3>
                  <p>
                    Built with generous whitespace, bold sans-serif typography, handwritten accents, and custom SVG line art.
                  </p>
                </div>
              </div>

              <div className="about-feature-row">
                <span className="about-icon-box is-purple">
                  <ShieldCheck size={17} />
                </span>
                <div>
                  <h3>Local Persistence</h3>
                  <p>
                    Your demo conversations are saved in localStorage so your messages remain intact after refreshing.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="btn-start-chatting about-cta"
                onClick={() => {
                  setAboutOpen(false);
                  onEnterChat();
                }}
              >
                <span>Open Chat Module</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
