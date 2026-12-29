import React, { useState, useEffect, useRef } from 'react';
import { X, RotateCcw, Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ConversationList from './components/ConversationList';
import ChatWindow from './components/ChatWindow';
import EmptyChatState from './components/EmptyChatState';
import NewChatModal from './components/NewChatModal';
import ProfilePanel from './components/ProfilePanel';
import HomePage from './components/HomePage';
import {
  PREDEFINED_CONTACTS,
  INITIAL_CONVERSATIONS,
  formatCurrentTime,
} from './data/chatData';
import './App.css';

const STORAGE_KEY = 'heythere_conversations_v1';
const AUTOREPLY_KEY = 'heythere_autoreply_v1';
const PROFILE_KEY = 'heyThereProfile';

const DEFAULT_PROFILE = {
  name: 'Aarav Mehta',
  email: '',
  username: '',
  bio: '',
  phone: '',
  status: 'Online',
  avatar: '',
};

export default function App() {
  const [conversations, setConversations] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall back to initial data if localStorage is unavailable or invalid
    }
    return INITIAL_CONVERSATIONS;
  });

  const [autoReplyEnabled, setAutoReplyEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTOREPLY_KEY);
      return saved === null ? true : JSON.parse(saved);
    } catch {
      return true;
    }
  });

  const [currentView, setCurrentView] = useState('home'); // 'home' | 'chat'
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [typingConvId, setTypingConvId] = useState(null);

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const replyTimeoutRef = useRef(null);

  // Build quick lookup map for contacts
  const contactsMap = PREDEFINED_CONTACTS.reduce((acc, contact) => {
    acc[contact.id] = contact;
    return acc;
  }, {});

  // Persist conversations to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } catch {
      // Ignore storage quota errors
    }
  }, [conversations]);

  // Persist auto-reply preference
  useEffect(() => {
    try {
      localStorage.setItem(AUTOREPLY_KEY, JSON.stringify(autoReplyEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [autoReplyEnabled]);

  // Cleanup pending reply timer on unmount
  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) {
        clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  const totalUnread = conversations.reduce(
    (sum, conv) => sum + (conv.unreadCount || 0),
    0
  );

  const selectedConversation = selectedId
    ? conversations.find((c) => c.id === selectedId) || null
    : null;
  const selectedContact = selectedConversation
    ? contactsMap[selectedConversation.contactId]
    : null;

  const handleSaveProfile = (updatedProfile) => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));
      setUserProfile(updatedProfile);
      return true;
    } catch {
      return false;
    }
  };

  const handleSelectConversation = (convId) => {
    setSelectedId(convId);
    setMobileShowChat(true);
    // Clear unread indicator when opening the conversation
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === convId ? { ...conv, unreadCount: 0 } : conv
      )
    );
  };

  const handleStartChatWithContact = (contactId) => {
    const existing = conversations.find((c) => c.contactId === contactId);
    if (existing) {
      handleSelectConversation(existing.id);
    } else {
      const newConv = {
        id: `conv-${contactId}-${Date.now()}`,
        contactId,
        unreadCount: 0,
        dateLabel: 'Today',
        messages: [],
      };
      setConversations((prev) => [newConv, ...prev]);
      setSelectedId(newConv.id);
      setMobileShowChat(true);
    }
    setActiveTab('chats');
    setIsNewChatOpen(false);
  };

  const handleSendMessage = ({ text, attachment }) => {
    if (!selectedConversation) return;
    const targetConvId = selectedConversation.id;
    const contact = contactsMap[selectedConversation.contactId];

    const outgoingMsg = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      attachment,
      time: formatCurrentTime(),
    };

    // Append message and move active conversation to the top
    setConversations((prev) => {
      const updated = prev.map((conv) =>
        conv.id === targetConvId
          ? {
              ...conv,
              dateLabel: 'Today',
              messages: [...conv.messages, outgoingMsg],
            }
          : conv
      );
      const active = updated.find((c) => c.id === targetConvId);
      const others = updated.filter((c) => c.id !== targetConvId);
      return active ? [active, ...others] : updated;
    });

    // Optional demo auto-reply simulation
    if (autoReplyEnabled && contact) {
      if (replyTimeoutRef.current) {
        clearTimeout(replyTimeoutRef.current);
      }
      setTypingConvId(targetConvId);

      replyTimeoutRef.current = setTimeout(() => {
        const replies = contact.autoReplies || [
          'Thanks for your message! Talk soon.',
        ];
        const randomReply =
          replies[Math.floor(Math.random() * replies.length)];

        const replyMsg = {
          id: `reply-${Date.now()}`,
          sender: 'them',
          text: randomReply,
          time: formatCurrentTime(),
        };

        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === targetConvId
              ? { ...conv, messages: [...conv.messages, replyMsg] }
              : conv
          )
        );
        setTypingConvId(null);
      }, 1100);
    }
  };

  const handleClearChat = () => {
    if (!selectedConversation) return;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selectedConversation.id ? { ...conv, messages: [] } : conv
      )
    );
  };

  const handleResetDemo = () => {
    setConversations(INITIAL_CONVERSATIONS);
    setSelectedId(null);
    setMobileShowChat(false);
    setSearchQuery('');
    setActiveTab('chats');
    setIsSettingsOpen(false);
  };

  if (currentView === 'home') {
    return (
      <HomePage
        onEnterChat={() => {
          setSelectedId(null);
          setMobileShowChat(false);
          setCurrentView('chat');
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setMobileShowChat(false);
        }}
        totalUnread={totalUnread}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onGoHome={() => {
          setSelectedId(null);
          setMobileShowChat(false);
          setCurrentView('home');
        }}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <ConversationList
        activeTab={activeTab}
        conversations={conversations}
        contactsMap={contactsMap}
        allContacts={PREDEFINED_CONTACTS}
        selectedId={selectedConversation?.id || null}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectConversation={handleSelectConversation}
        onOpenNewChat={() => setIsNewChatOpen(true)}
        onStartChatWithContact={handleStartChatWithContact}
        isHiddenOnMobile={mobileShowChat}
      />

      {selectedConversation && selectedContact ? (
        <ChatWindow
          conversation={selectedConversation}
          contact={selectedContact}
          isTyping={typingConvId === selectedConversation.id}
          autoReplyEnabled={autoReplyEnabled}
          onToggleAutoReply={() => setAutoReplyEnabled((prev) => !prev)}
          onSendMessage={handleSendMessage}
          onClearChat={handleClearChat}
          onBackMobile={() => {
            setMobileShowChat(false);
            setSelectedId(null);
          }}
          isVisibleOnMobile={mobileShowChat}
        />
      ) : (
        <EmptyChatState />
      )}

      <ProfilePanel
        isOpen={isProfileOpen}
        profile={userProfile}
        onSave={handleSaveProfile}
        onClose={() => setIsProfileOpen(false)}
      />

      <NewChatModal
        isOpen={isNewChatOpen}
        onClose={() => setIsNewChatOpen(false)}
        contacts={PREDEFINED_CONTACTS}
        existingContactIds={conversations.map((c) => c.contactId)}
        onSelectContact={handleStartChatWithContact}
      />

      {/* Minimal Settings Modal */}
      {isSettingsOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsSettingsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
        >
          <div className="modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 id="settings-title" className="modal-title">
                  App <span className="modal-title-hand">settings</span>
                </h2>
                <p className="modal-subtitle">
                  Customize your HeyThere. demo experience.
                </p>
              </div>
              <button
                type="button"
                className="btn-icon-minimal"
                onClick={() => setIsSettingsOpen(false)}
                aria-label="Close settings"
              >
                <X size={18} />
              </button>
            </div>

            <div className="settings-list">
              <div className="settings-row">
                <div className="settings-info">
                  <div className="settings-label">
                    <Sparkles size={15} className="text-purple" />
                    <span>Demo auto-reply</span>
                  </div>
                  <p className="settings-desc">
                    Simulate a friendly reply after sending a message.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoReplyEnabled}
                  className={`toggle-switch ${autoReplyEnabled ? 'is-on' : ''}`}
                  onClick={() => setAutoReplyEnabled((prev) => !prev)}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>

              <div className="settings-row">
                <div className="settings-info">
                  <div className="settings-label">
                    <RotateCcw size={15} className="text-orange" />
                    <span>Reset demo data</span>
                  </div>
                  <p className="settings-desc">
                    Restore the original sample conversations in localStorage.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-outline-sm"
                  onClick={handleResetDemo}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
