import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onOpenChat, onOpenAbout, onGoHome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="home-navbar">
      <div className="home-navbar-left">
        <button
          type="button"
          className="home-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} strokeWidth={1.9} /> : <Menu size={22} strokeWidth={1.9} />}
        </button>

        <button
          type="button"
          className="home-logo"
          onClick={onGoHome}
          aria-label="HeyThere. Home"
        >
          <span className="home-logo-hey">Hey</span>
          <span className="home-logo-there">There.</span>
        </button>
      </div>

      <nav className="home-navbar-right" aria-label="Landing navigation">
        <button
          type="button"
          className="home-nav-link is-active"
          onClick={onGoHome}
        >
          Home
        </button>
        <button
          type="button"
          className="home-nav-link"
          onClick={onOpenAbout}
        >
          About
        </button>
        <button
          type="button"
          className="btn-open-chat-pill"
          onClick={onOpenChat}
        >
          Open Chat
        </button>
      </nav>

      {/* Mobile / Quick Menu Popover */}
      {menuOpen && (
        <div className="home-mobile-menu" role="menu">
          <button
            type="button"
            className="home-mobile-link"
            onClick={() => {
              onGoHome();
              setMenuOpen(false);
            }}
          >
            Home
          </button>
          <button
            type="button"
            className="home-mobile-link"
            onClick={() => {
              onOpenAbout();
              setMenuOpen(false);
            }}
          >
            About HeyThere.
          </button>
          <button
            type="button"
            className="home-mobile-link is-accent"
            onClick={() => {
              onOpenChat();
              setMenuOpen(false);
            }}
          >
            Open Chat →
          </button>
        </div>
      )}
    </header>
  );
}
