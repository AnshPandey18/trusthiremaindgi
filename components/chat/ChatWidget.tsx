import { useState, useRef, useEffect } from 'react';
import { FaPaperclip, FaPaperPlane, FaTimes, FaFile, FaImage, FaVideo, FaFilePdf } from 'react-icons/fa';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file';
  fileInfo?: {
    name: string;
    type: string;
    size: string;
    url: string;
  };
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatWidget = ({ isOpen, onClose }: ChatWidgetProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'John Doe',
      content: 'Hi there! How can I help you with the project?',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      type: 'text'
    },
    {
      id: '2',
      sender: 'Client',
      content: 'I need the latest design files for review',
      timestamp: new Date(Date.now() - 3500000).toISOString(),
      type: 'text'
    },
    {
      id: '3',
      sender: 'John Doe',
      content: "Sure, I'll send them right away",
      timestamp: new Date(Date.now() - 3400000).toISOString(),
      type: 'text'
    },
    {
      id: '4',
      sender: 'John Doe',
      content: 'Here are the design files',
      timestamp: new Date(Date.now() - 3300000).toISOString(),
      type: 'file',
      fileInfo: {
        name: 'design-mockup-v2.fig',
        type: 'figma',
        size: '2.4 MB',
        url: '#'
      }
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
        sender: 'John Doe',
        content: newMessage,
        timestamp: new Date().toISOString(),
        type: 'text'
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      
      // Simulate file upload
      setTimeout(() => {
        const fileType = file.name.split('.').pop()?.toLowerCase() || '';
        let fileIcon = 'file';
        
        if (['jpg', 'jpeg', 'png', 'gif'].includes(fileType)) {
          fileIcon = 'image';
        } else if (['mp4', 'mov', 'avi'].includes(fileType)) {
          fileIcon = 'video';
        } else if (['pdf'].includes(fileType)) {
          fileIcon = 'pdf';
        }
        
        const message: Message = {
          id: Date.now().toString(),
          sender: 'John Doe',
          content: `Sent a file: ${file.name}`,
          timestamp: new Date().toISOString(),
          type: 'file',
          fileInfo: {
            name: file.name,
            type: fileIcon,
            size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
            url: '#'
          }
        };
        
        setMessages([...messages, message]);
        setIsUploading(false);
      }, 1000);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <FaImage className="text-blue-500" />;
      case 'video':
        return <FaVideo className="text-red-500" />;
      case 'pdf':
        return <FaFilePdf className="text-red-500" />;
      default:
        return <FaFile className="text-gray-500" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white rounded-xl shadow-lg overflow-hidden z-50">
      <div className="bg-primary-600 text-white p-3 flex justify-between items-center">
        <h3 className="font-semibold">Chat & File Sharing</h3>
        <button onClick={onClose} className="text-white hover:text-gray-200">
          <FaTimes />
        </button>
      </div>
      
      <div className="h-96 overflow-y-auto p-4 bg-gray-50">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`mb-4 ${message.sender === 'John Doe' ? 'text-right' : 'text-left'}`}
          >
            <div className={`inline-block max-w-[80%] rounded-lg p-3 ${
              message.sender === 'John Doe' 
                ? 'bg-primary-100 text-primary-900' 
                : 'bg-white text-gray-800 shadow-sm'
            }`}>
              {message.type === 'text' ? (
                <p>{message.content}</p>
              ) : (
                <div className="flex items-center space-x-2">
                  {getFileIcon(message.fileInfo?.type || 'file')}
                  <div>
                    <p className="font-medium">{message.fileInfo?.name}</p>
                    <p className="text-xs text-gray-500">{message.fileInfo?.size}</p>
                  </div>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-1">{formatTime(message.timestamp)}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSendMessage} className="p-3 border-t">
        <div className="flex items-center">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-gray-300 rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-gray-200 p-2 hover:bg-gray-300"
            disabled={isUploading}
          >
            {isUploading ? (
              <span className="text-xs">Uploading...</span>
            ) : (
              <FaPaperclip className="text-gray-600" />
            )}
          </button>
          <button
            type="submit"
            className="bg-primary-600 text-white p-2 rounded-r-lg hover:bg-primary-700"
          >
            <FaPaperPlane />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWidget; 