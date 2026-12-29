# HeyThere. — React Chat Module

> **Good conversations start here.**

A modern, minimalist, and editorial-inspired Chat Module built with **React.js** and **Vite** for a college practical assignment (*"Write a program to build a chat module using React"*).

---

## Features

- **Three-Pane Messaging Layout**: Compact navigation sidebar, searchable conversation list, and spacious active chat window.
- **Real-Time Demo Messaging**: Type and send messages using the Send button or `Enter` key, with automatic scroll to the newest message.
- **Simulated Auto-Reply (Demo)**: Optional simulated reply with a typing indicator (toggleable in Settings or the chat header menu).
- **Search & Empty States**: Filter conversations or contacts by name with a friendly hand-drawn empty state when no matches are found.
- **New Chat Flow**: Start a new conversation with predefined contacts via the **New chat** modal or the **Contacts** directory.
- **Emoji Picker & File Attachment Preview**: Clickable emoji popover and local file-name attachment preview in the message composer.
- **Unread & Online Indicators**: Visual online/offline status dots and orange unread message indicators that clear when opened.
- **Local Persistence**: Conversations and preferences are saved to `localStorage` so messages persist across page reloads.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports (with mobile back navigation).

---

## Tech Stack

- **React 18** (Functional Components + `useState`, `useEffect`, `useRef`)
- **Vite**
- **CSS3** (Custom properties, Flexbox, CSS Grid)
- **Lucide React** (Minimalist outline icons)
- **Google Fonts** (`Plus Jakarta Sans` & `Caveat`)

---

## Project Structure

```text
src/
├── components/
│   ├── ChatHeader.jsx         # Contact info, online status, and options menu
│   ├── ChatWindow.jsx         # Active chat thread, welcome banner, auto-scroll
│   ├── ConversationItem.jsx   # Individual conversation row with unread/online dots
│   ├── ConversationList.jsx   # Searchable list of conversations & contacts
│   ├── Illustrations.jsx      # Custom hand-drawn SVG accents (sparkle, bubble, empty state)
│   ├── MessageBubble.jsx      # Incoming/outgoing message bubbles with timestamps
│   ├── MessageInput.jsx       # Message composer with emoji picker & attachment preview
│   ├── NewChatModal.jsx       # Modal to start a chat with predefined contacts
│   └── Sidebar.jsx            # Navigation rail with branding and user profile
├── data/
│   └── chatData.js            # Demo contacts, initial conversations, and helpers
├── App.jsx                    # Main state management and localStorage persistence
├── App.css                    # Component and responsive layout styles
├── index.css                  # Design tokens (palette, typography) and base reset
└── main.jsx                   # React entry point
```

---

## Installation & Running Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (typically `http://localhost:5173`).
