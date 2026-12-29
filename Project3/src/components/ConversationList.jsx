import React from 'react';
import { Search, Plus, X, MessageCircle } from 'lucide-react';
import ConversationItem from './ConversationItem';
import { SparkleDoodle, EmptyStateDoodle } from './Illustrations';

export default function ConversationList({
  activeTab,
  conversations,
  contactsMap,
  allContacts,
  selectedId,
  searchQuery,
  onSearchChange,
  onSelectConversation,
  onOpenNewChat,
  onStartChatWithContact,
  isHiddenOnMobile,
}) {
  const filteredConversations = conversations.filter((conv) => {
    const contact = contactsMap[conv.contactId];
    if (!contact) return false;
    return contact.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
  });

  const filteredContacts = allContacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
    contact.role.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <section
      className={`conversation-panel ${isHiddenOnMobile ? 'mobile-hidden' : ''}`}
      aria-label={activeTab === 'contacts' ? 'Contacts' : 'Conversations'}
    >
      {/* Header */}
      <div className="panel-header">
        <div className="panel-title-group">
          <div className="panel-heading-row">
            <h1 className="panel-heading">
              {activeTab === 'contacts' ? 'Contacts.' : 'Messages.'}
            </h1>
            <SparkleDoodle className="heading-sparkle" />
          </div>
          <span className="handwritten-accent">Let&apos;s talk!</span>
        </div>

        <button
          type="button"
          className="btn-new-chat"
          onClick={onOpenNewChat}
          title="Start a new conversation"
        >
          <Plus size={16} strokeWidth={2.2} />
          <span>New chat</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-wrap">
        <Search size={16} className="search-icon" aria-hidden="true" />
        <input
          type="text"
          className="search-input"
          placeholder={
            activeTab === 'contacts'
              ? 'Search contacts...'
              : 'Search conversations...'
          }
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search conversations"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* List Area */}
      <div className="conversation-scroll">
        {activeTab === 'contacts' ? (
          filteredContacts.length > 0 ? (
            <div className="contacts-directory">
              {filteredContacts.map((contact) => (
                <button
                  key={contact.id}
                  type="button"
                  className="directory-item"
                  onClick={() => onStartChatWithContact(contact.id)}
                >
                  <div
                    className="avatar avatar-md"
                    style={{
                      backgroundColor: contact.avatarBg,
                      color: contact.avatarColor,
                    }}
                  >
                    {contact.initials}
                    <span
                      className={`status-dot ${contact.online ? 'is-online' : 'is-offline'}`}
                    />
                  </div>
                  <div className="directory-info">
                    <span className="conversation-name">{contact.name}</span>
                    <span className="directory-role">{contact.role}</span>
                  </div>
                  <span className="directory-action" title="Message">
                    <MessageCircle size={16} />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <EmptyStateDoodle />
              <p className="empty-title">No contacts found</p>
              <p className="empty-subtitle">
                Try another name or clear your search.
              </p>
            </div>
          )
        ) : filteredConversations.length > 0 ? (
          <div className="conversation-items" role="list">
            {filteredConversations.map((conv) => {
              const contact = contactsMap[conv.contactId];
              if (!contact) return null;
              return (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  contact={contact}
                  isSelected={conv.id === selectedId}
                  onSelect={onSelectConversation}
                />
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <EmptyStateDoodle />
            <p className="empty-title">No conversations found</p>
            <p className="empty-subtitle">
              We couldn&apos;t find &ldquo;{searchQuery}&rdquo;. Try a different name or start a new chat.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
