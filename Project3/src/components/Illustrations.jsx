import React from 'react';

// Tiny orange hand-drawn sparkle near the Messages heading
export function SparkleDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.5C12.3 7.2 14.8 9.7 19.5 10C14.8 10.3 12.3 12.8 12 17.5C11.7 12.8 9.2 10.3 4.5 10C9.2 9.7 11.7 7.2 12 2.5Z"
        stroke="#FF6548"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="18" r="1.3" fill="#FF6548" />
    </svg>
  );
}

// Minimalist hand-drawn speech bubble illustration (black outline + purple & orange accents)
export function SpeechBubbleDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      width="44"
      height="40"
      viewBox="0 0 48 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 12.5C9 8.91015 11.9101 6 15.5 6H35.5C39.0899 6 42 8.91015 42 12.5V25.5C42 29.0899 39.0899 32 35.5 32H21L13.5 38.5V32H15.5C11.9101 32 9 29.0899 9 25.5V12.5Z"
        fill="#FFFFFF"
        stroke="#191919"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="19" r="1.8" fill="#6C3CE1" />
      <circle cx="25.5" cy="19" r="1.8" fill="#FF6548" />
      <circle cx="31.5" cy="19" r="1.8" fill="#191919" />
      <path
        d="M5 10L3 7M45 10L47 8"
        stroke="#FF6548"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Small curved hand-drawn underline accent
export function CurvedLineDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      width="68"
      height="10"
      viewBox="0 0 68 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 7C18 2.5 46 2 66 6.5"
        stroke="#6C3CE1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Friendly empty-state illustration when search returns no results or no chat is selected
export function EmptyStateDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      width="96"
      height="84"
      viewBox="0 0 96 84"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="16"
        y="18"
        width="54"
        height="38"
        rx="12"
        fill="#F5F1FF"
        stroke="#191919"
        strokeWidth="1.8"
      />
      <path
        d="M28 56L22 67L37 56"
        fill="#F5F1FF"
        stroke="#191919"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="37" r="2.5" fill="#191919" />
      <circle cx="43" cy="37" r="2.5" fill="#6C3CE1" />
      <circle cx="52" cy="37" r="2.5" fill="#FF6548" />
      <path
        d="M77 14C77.3 18.2 79.3 20.2 83.5 20.5C79.3 20.8 77.3 22.8 77 27C76.7 22.8 74.7 20.8 70.5 20.5C74.7 20.2 76.7 18.2 77 14Z"
        stroke="#FF6548"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 64C8 61 7 56 9 52"
        stroke="#6C3CE1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
