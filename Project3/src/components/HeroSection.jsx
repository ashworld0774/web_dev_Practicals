import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import FriendsIllustration from './FriendsIllustration';

export default function HeroSection({ onStartChatting }) {
  return (
    <section className="hero-section">
      {/* Main Hero Grid: Illustration on the left, Editorial Typography in the centre */}
      <div className="hero-content">
        <div className="hero-illustration-col">
          <FriendsIllustration className="hero-friends-svg" />
        </div>

        <div className="hero-text-col">
          <p className="hero-intro">
            A little space for better conversations.
          </p>

          <h1 className="hero-heading">
            <span className="hero-line-one">Hello there,</span>
            <span className="hero-line-two">
              <span className="hero-handwritten">let&apos;s</span>
              <span className="hero-bold-talk">talk.</span>
            </span>
          </h1>

          <p className="hero-subtitle">
            Real connections. Simple conversations.
          </p>

          <div className="hero-cta-wrap">
            <button
              type="button"
              className="btn-start-chatting"
              onClick={onStartChatting}
            >
              <span>Start Chatting</span>
              <ArrowRight size={18} strokeWidth={2.2} className="cta-arrow" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Decorative Area */}
      <div className="hero-bottom-decor">
        {/* Left subtle outline cloud */}
        <svg
          className="decor-cloud decor-cloud-left"
          width="86"
          height="36"
          viewBox="0 0 86 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 30C6 30 3 27 3 23C3 19.5 5.5 16.6 9 16C11 9.5 17 5 24 5C31.5 5 38 10 39.5 17C42.5 15.5 46.5 16 49 18.5C52 16.5 56.5 17.5 58 21C62 21 65 24 65 27.5C65 28.5 64.7 29.3 64.3 30H10Z"
            stroke="#191919"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Center checkmark & tagline */}
        <div className="hero-footer-note">
          <span className="orange-check-badge" aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>Good conversations start here.</span>
        </div>

        {/* Right subtle curved line & sparkle */}
        <svg
          className="decor-cloud decor-cloud-right"
          width="110"
          height="42"
          viewBox="0 0 110 42"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 34C26 24 44 26 62 18C76 12 89 15 102 8"
            stroke="#191919"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="88" cy="28" r="2.2" fill="#6C3CE1" fillOpacity="0.6" />
          <circle cx="24" cy="14" r="2" fill="#FF6548" fillOpacity="0.7" />
        </svg>
      </div>
    </section>
  );
}
