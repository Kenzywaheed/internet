import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { useLanguage } from '../context/LanguageContext';
import { Search, Send, Paperclip, MoreVertical, ArrowLeft } from 'lucide-react';

interface Contact {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  active: boolean;
}

interface Message {
  id: number;
  text: string;
  time: string;
  isOwn: boolean;
}

const initialContacts: Contact[] = [
  { id: 1, name: 'Ahmed Al-Fayed', lastMessage: 'Thank you for the update.', time: '10:42 AM', unread: 0, active: true },
  { id: 2, name: 'Fatima Bello', lastMessage: 'When is the deadline for visa renewal?', time: 'Yesterday', unread: 2, active: false },
  { id: 3, name: 'Raj Patel', lastMessage: 'I have submitted my transcript.', time: 'Monday', unread: 0, active: false },
];

const initialMessages: Record<number, Message[]> = {
  1: [
    { id: 1, text: 'Hello Advisor, I wanted to ask about the enrollment letter process.', time: '10:30 AM', isOwn: false },
    { id: 2, text: 'Hi Ahmed. You can request it through the Requests tab. It usually takes 2-3 business days to process.', time: '10:35 AM', isOwn: true },
    { id: 3, text: 'Thank you for the update.', time: '10:42 AM', isOwn: false },
  ],
};

export function Messages(): React.ReactElement {
  const { translations } = useLanguage();
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(initialContacts[0]);
  const [messages, setMessages] = useState<Record<number, Message[]>>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedContact) return;

    const message: Message = {
      id: Date.now(),
      text: newMessage,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };

    setMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), message],
    }));

    setContacts((prev) =>
      prev.map((c) =>
        c.id === selectedContact.id
          ? { ...c, lastMessage: newMessage, time: 'Just now' }
          : c
      )
    );

    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const currentMessages = selectedContact ? messages[selectedContact.id] || [] : [];

  return (
    <div className="h-[calc(100vh-140px)] animate-in fade-in duration-500 flex flex-col">
      <h1 className="text-2xl font-bold text-must-text-primary mb-4 shrink-0">
        {translations.messagesTitle}
      </h1>

      <Card className="flex-1 flex overflow-hidden">
        {/* Contacts List */}
        <div className="w-full md:w-1/3 border-r border-must-border flex flex-col bg-must-surface">
          <div className="p-4 border-b border-must-border">
            <Input
              placeholder={translations.search}
              icon={<Search className="w-4 h-4" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-custom">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className={`p-4 border-b border-must-border cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                  selectedContact?.id === contact.id ? 'bg-slate-50 dark:bg-slate-800/80' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-must-navy text-white flex items-center justify-center font-bold">
                      {contact.name.charAt(0)}
                    </div>
                    {contact.active && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-semibold text-sm text-must-text-primary truncate">
                        {contact.name}
                      </h3>
                      <span className="text-xs text-must-text-secondary shrink-0">
                        {contact.time}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p
                        className={`text-sm truncate ${
                          contact.unread > 0 ? 'font-semibold text-must-text-primary' : 'text-must-text-secondary'
                        }`}
                      >
                        {contact.lastMessage}
                      </p>
                      {contact.unread > 0 && (
                        <span className="bg-must-green text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col bg-slate-50 dark:bg-[#0f172a]">
          {/* Chat Header */}
          <div className="h-16 border-b border-must-border bg-must-surface flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedContact(null)}
                className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 rounded-full bg-must-navy text-white flex items-center justify-center font-bold">
                {selectedContact?.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-semibold text-must-text-primary">
                  {selectedContact?.name}
                </h2>
                <p className="text-xs text-green-500">{translations.online}</p>
              </div>
            </div>
            <button className="p-2 text-must-text-secondary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-custom">
            <div className="flex justify-center">
              <span className="text-xs font-medium text-must-text-secondary bg-must-surface px-3 py-1 rounded-full border border-must-border shadow-sm">
                Today
              </span>
            </div>

            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`${
                    msg.isOwn
                      ? 'bg-must-navy text-white rounded-2xl rounded-tr-sm'
                      : 'bg-must-surface border border-must-border text-must-text-primary rounded-2xl rounded-tl-sm'
                  } px-4 py-2 max-w-[70%] shadow-sm`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <span
                    className={`text-[10px] mt-1 block text-right ${
                      msg.isOwn ? 'text-blue-200' : 'text-must-text-secondary'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-must-surface border-t border-must-border shrink-0">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-must-border rounded-full px-4 py-2">
              <button className="text-must-text-secondary hover:text-must-navy transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                type="text"
                placeholder={translations.typeMessage}
                className="flex-1 bg-transparent outline-none text-sm text-must-text-primary px-2"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleSendMessage}
                className="w-8 h-8 bg-must-green text-white rounded-full flex items-center justify-center hover:bg-green-700 transition-colors shrink-0"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
