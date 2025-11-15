import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaTimes, FaUser, FaUserCircle } from 'react-icons/fa';

interface Message {
  id: string;
  sender: 'user' | 'client';
  content: string;
  timestamp: Date;
}

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  clientName: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ isOpen, onClose, clientName }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'client',
      content: 'Hi! I wanted to discuss the project timeline.',
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      sender: 'user',
      content: 'Sure, I\'m available. What concerns do you have?',
      timestamp: new Date(Date.now() - 3500000),
    },
    {
      id: '3',
      sender: 'client',
      content: 'I was wondering if we could accelerate the delivery date by a week?',
      timestamp: new Date(Date.now() - 3400000),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: 'user',
        content: newMessage,
        timestamp: new Date(),
      };
      setMessages([...messages, message]);
      setNewMessage('');

      // Simulate client response
      setTimeout(() => {
        const clientResponse: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'client',
          content: 'Thanks for your message. I\'ll get back to you shortly.',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, clientResponse]);
      }, 1000);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-xl z-50">
      {/* Chat Header */}
      <div className="bg-emerald-600 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div className="flex items-center">
          <FaUserCircle className="text-2xl mr-2" />
          <div>
            <h3 className="font-semibold">{clientName}</h3>
            <p className="text-xs text-emerald-100">Online</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-emerald-100 transition-colors"
        >
          <FaTimes />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="h-96 overflow-y-auto p-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.sender === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-gray-800 border border-gray-200'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-emerald-100' : 'text-gray-500'}`}>
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
          <button
            type="submit"
            className="bg-emerald-600 text-white px-4 py-2 rounded-r-lg hover:bg-emerald-700 transition-colors"
          >
            <FaPaperPlane />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow; 