import React from 'react';

// Editorial hand-drawn line-art illustration of two friends talking.
// Thin black outlines (#191919), mostly white interiors, flat purple (#6C3CE1)
// and orange (#FF6548) clothing/accessory accents, inspired by the reference.
export default function FriendsIllustration({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 340 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Two friends having a friendly conversation"
    >
      {/* Subtle outline cloud behind */}
      <path
        d="M238 96C240 86 249 80 258 82C263 75 275 75 280 83C288 83 294 90 293 98H238Z"
        stroke="#191919"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tiny orange sparkle */}
      <path
        d="M168 38C168.4 44.2 171.8 47.6 178 48C171.8 48.4 168.4 51.8 168 58C167.6 51.8 164.2 48.4 158 48C164.2 47.6 167.6 44.2 168 38Z"
        stroke="#FF6548"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small speech bubble above left friend (orange accent) */}
      <g>
        <path
          d="M52 44C52 38.4772 56.4772 34 62 34H106C111.523 34 116 38.4772 116 44V64C116 69.5228 111.523 74 106 74H82L70 84V74H62C56.4772 74 52 69.5228 52 64V44Z"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="72" cy="54" r="2.6" fill="#FF6548" />
        <circle cx="84" cy="54" r="2.6" fill="#FF6548" />
        <circle cx="96" cy="54" r="2.6" fill="#191919" />
      </g>

      {/* Small reply speech bubble above right friend (purple accent) */}
      <g>
        <path
          d="M198 56C198 51.5817 201.582 48 206 48H240C244.418 48 248 51.5817 248 56V72C248 76.4183 244.418 80 240 80H230L236 89L221 80H206C201.582 80 198 76.4183 198 72V56Z"
          fill="#F5F1FF"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M210 61H235M210 68H227"
          stroke="#6C3CE1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* ================= LEFT FRIEND (Purple sweater, waving/gesturing) ================= */}
      <g>
        {/* Back leg */}
        <path
          d="M84 222L74 282L88 284L98 225"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Front leg */}
        <path
          d="M101 222L108 284L122 283L115 220"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shoes (purple flat accent) */}
        <path
          d="M73 282L64 288C62 290 64 293 68 293H88L88 283Z"
          fill="#6C3CE1"
          stroke="#191919"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M108 284L108 293H128C132 293 133 289 129 287L122 283Z"
          fill="#6C3CE1"
          stroke="#191919"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />

        {/* Torso / Sweater (flat purple) */}
        <path
          d="M78 156C76 144 84 137 98 137C112 137 120 144 121 156L123 222H79L78 156Z"
          fill="#6C3CE1"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Left arm raised waving warmly */}
        <path
          d="M80 148L56 128L46 105"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M78 160L48 136L39 110"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hand */}
        <path
          d="M39 110C37 104 42 99 46 103C47 104 47 106 46 108"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Tiny motion lines near waving hand */}
        <path
          d="M31 104L26 100M34 95L31 89"
          stroke="#FF6548"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Right arm gesturing toward friend */}
        <path
          d="M119 152L144 168L156 161"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="159"
          cy="159"
          r="4.5"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.8"
        />

        {/* Neck & Head */}
        <path
          d="M95 129V138M104 129V138"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="100"
          cy="113"
          r="16"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
        />
        {/* Minimalist hair */}
        <path
          d="M84 111C83 100 91 93 101 94C110 94 116 100 116 108C111 104 103 103 95 105C90 106 87 108 84 111Z"
          fill="#191919"
        />
        {/* Minimalist facial expression */}
        <circle cx="104" cy="112" r="1.4" fill="#191919" />
        <path
          d="M101 119C104 121 108 120 110 118"
          stroke="#191919"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* ================= RIGHT FRIEND (Orange top, holding coffee cup) ================= */}
      <g>
        {/* Legs */}
        <path
          d="M196 222L192 284L206 284L210 222"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M214 222L224 283L238 281L228 220"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shoes (orange flat accent) */}
        <path
          d="M192 284L182 289C180 291 182 293 186 293H206V284Z"
          fill="#FF6548"
          stroke="#191919"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M224 283L224 293H245C249 293 250 289 246 287L238 281Z"
          fill="#FF6548"
          stroke="#191919"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />

        {/* Torso / Top (flat orange) */}
        <path
          d="M192 156C192 144 200 137 213 137C226 137 233 144 234 156L235 222H191L192 156Z"
          fill="#FF6548"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Left arm holding a small coffee cup */}
        <path
          d="M192 152L173 173L186 184"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Coffee cup */}
        <rect
          x="176"
          y="174"
          width="13"
          height="15"
          rx="2.5"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.7"
        />
        <path
          d="M180 169C180 166 183 165 182 162M185 169C185 166 188 165 187 162"
          stroke="#191919"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Right arm relaxed */}
        <path
          d="M233 154L247 188L240 202"
          stroke="#191919"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck & Head */}
        <path
          d="M209 129V138M218 129V138"
          stroke="#191919"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="213"
          cy="113"
          r="16"
          fill="#FFFFFF"
          stroke="#191919"
          strokeWidth="1.9"
        />
        {/* Minimalist bob/wavy hair */}
        <path
          d="M229 114C231 101 223 93 212 94C202 94 196 101 197 110C202 105 212 103 221 107C225 109 227 111 229 114Z"
          fill="#191919"
        />
        <path
          d="M228 112C232 119 231 128 226 132"
          stroke="#191919"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Minimalist facial expression */}
        <circle cx="207" cy="112" r="1.4" fill="#191919" />
        <path
          d="M202 118C204 120 208 121 211 119"
          stroke="#191919"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Subtle hand-drawn ground line */}
      <path
        d="M36 296C106 293 214 294 286 297"
        stroke="#191919"
        strokeOpacity="0.25"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
