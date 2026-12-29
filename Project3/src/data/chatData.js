// Demo contacts, initial conversations, and helper data for HeyThere.
// All data is stored locally in the browser (localStorage) for demonstration.

export const CURRENT_USER = {
  id: 'me',
  name: 'Aarav Mehta',
  initials: 'AM',
  role: 'Product Designer',
  status: 'online',
  avatarBg: '#F5F1FF',
  avatarColor: '#6C3CE1',
};

export const PREDEFINED_CONTACTS = [
  {
    id: 'alex',
    name: 'Alex Morgan',
    initials: 'AM',
    role: 'Creative Director',
    online: true,
    lastSeen: 'Online',
    avatarBg: '#F5F1FF',
    avatarColor: '#6C3CE1',
    autoReplies: [
      "That sounds great! Let's lock in the layout after lunch.",
      "Love that direction — the whitespace feels super clean.",
      "Just sent you a quick note on the typography spacing!",
    ],
  },
  {
    id: 'sarah',
    name: 'Sarah Wilson',
    initials: 'SW',
    role: 'Frontend Lead',
    online: true,
    lastSeen: 'Online',
    avatarBg: '#FFF0ED',
    avatarColor: '#FF6548',
    autoReplies: [
      "Awesome, I'll review the React components right away!",
      "Totally agree — keeping state simple makes everything faster.",
      "Can we test the mobile drawer together in 10 mins?",
    ],
  },
  {
    id: 'james',
    name: 'James Carter',
    initials: 'JC',
    role: 'UX Researcher',
    online: false,
    lastSeen: 'Last seen 2h ago',
    avatarBg: '#F4F4F4',
    avatarColor: '#191919',
    autoReplies: [
      "Thanks for the update! I'll check this as soon as I'm back at my desk.",
      "Users really liked the handwritten accent in the prototype.",
      "Got it — adding that feedback to our usability notes.",
    ],
  },
  {
    id: 'emily',
    name: 'Emily Davis',
    initials: 'ED',
    role: 'Brand Illustrator',
    online: true,
    lastSeen: 'Online',
    avatarBg: '#F5F1FF',
    avatarColor: '#6C3CE1',
    autoReplies: [
      "Ooh, I just sketched two more little sparkles for the header!",
      "Haha, yes! Minimal line art fits the white canvas so well.",
      "Let me know if you want another speech bubble variation.",
    ],
  },
  {
    id: 'daniel',
    name: 'Daniel Brown',
    initials: 'DB',
    role: 'Product Manager',
    online: false,
    lastSeen: 'Last seen yesterday',
    avatarBg: '#FFF0ED',
    avatarColor: '#FF6548',
    autoReplies: [
      "Sounds like a plan. Let's sync up tomorrow morning!",
      "Great progress on the chat module — looks super crisp.",
      "Marked it as ready for the demo walkthrough.",
    ],
  },
  {
    id: 'maya',
    name: 'Maya Lin',
    initials: 'ML',
    role: 'Motion Designer',
    online: true,
    lastSeen: 'Online',
    avatarBg: '#F4F4F4',
    avatarColor: '#191919',
    autoReplies: [
      "Hey! Just saw your message — excited to collaborate on this.",
      "Subtle 150ms transitions will make the bubbles feel effortless.",
    ],
  },
  {
    id: 'noah',
    name: 'Noah Patel',
    initials: 'NP',
    role: 'Design Systems',
    online: false,
    lastSeen: 'Last seen 5h ago',
    avatarBg: '#F5F1FF',
    avatarColor: '#6C3CE1',
    autoReplies: [
      "Checked the colour tokens — #6C3CE1 and #FF6548 contrast nicely!",
      "I'll share the spacing guidelines shortly.",
    ],
  },
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-alex',
    contactId: 'alex',
    unreadCount: 0,
    dateLabel: 'Today',
    messages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Hey Aarav! Did you get a chance to look at the new editorial layout?',
        time: '10:12 AM',
      },
      {
        id: 'm2',
        sender: 'me',
        text: 'Yes! The clean white canvas with the handwritten accent looks so fresh.',
        time: '10:14 AM',
      },
      {
        id: 'm3',
        sender: 'them',
        text: 'Right? Minimalist typography really lets the conversations breathe. Ready for the afternoon review?',
        time: '10:16 AM',
      },
    ],
  },
  {
    id: 'conv-sarah',
    contactId: 'sarah',
    unreadCount: 2,
    dateLabel: 'Today',
    messages: [
      {
        id: 'm4',
        sender: 'them',
        text: 'Morning! I pushed the responsive sidebar tweaks.',
        time: '9:30 AM',
      },
      {
        id: 'm5',
        sender: 'them',
        text: 'Could you check how the purple active state feels on tablet?',
        time: '9:31 AM',
      },
    ],
  },
  {
    id: 'conv-james',
    contactId: 'james',
    unreadCount: 0,
    dateLabel: 'Today',
    messages: [
      {
        id: 'm6',
        sender: 'me',
        text: 'Hey James, how did the user testing session go?',
        time: 'Yesterday',
      },
      {
        id: 'm7',
        sender: 'them',
        text: 'Super well! Everyone found the search and new chat flow intuitive.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'conv-emily',
    contactId: 'emily',
    unreadCount: 1,
    dateLabel: 'Today',
    messages: [
      {
        id: 'm8',
        sender: 'them',
        text: 'Just finished the hand-drawn speech bubble and sparkle icons!',
        time: '11:05 AM',
      },
    ],
  },
  {
    id: 'conv-daniel',
    contactId: 'daniel',
    unreadCount: 0,
    dateLabel: 'Yesterday',
    messages: [
      {
        id: 'm9',
        sender: 'them',
        text: 'Great job on the sprint demo! Catch up tomorrow?',
        time: 'Yesterday',
      },
      {
        id: 'm10',
        sender: 'me',
        text: 'Definitely, talk tomorrow morning!',
        time: 'Yesterday',
      },
    ],
  },
];

export const EMOJI_LIST = [
  '😊', '👋', '✨', '🎉', '💜', '🧡',
  '👍', '🙌', '💡', '☕', '🚀', '💬',
  '😄', '🤝', '🔥', '✅', '🎨', '📝',
];

export function formatCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}
