import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Notification {
  id: number;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  icon: string;
}

export default function NotificationBar() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'info',
      message: 'New AI features available! Try our smart hiring assistant.',
      icon: '/images/ai-notification.png',
    },
    {
      id: 2,
      type: 'success',
      message: 'Your profile is 80% complete. Complete it to get more job matches.',
      icon: '/images/profile-notification.png',
    },
    {
      id: 3,
      type: 'warning',
      message: 'Verify your email to access all features.',
      icon: '/images/email-notification.png',
    },
  ]);

  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (notifications.length > 0) {
      setCurrentNotification(notifications[0]);
      setIsVisible(true);
    }
  }, [notifications]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      setNotifications(prev => prev.slice(1));
      if (notifications.length > 1) {
        setCurrentNotification(notifications[1]);
        setIsVisible(true);
      } else {
        setCurrentNotification(null);
      }
    }, 300);
  };

  if (!currentNotification) return null;

  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 text-green-800 border-green-200';
      case 'error':
        return 'bg-red-50 text-red-800 border-red-200';
      case 'warning':
        return 'bg-yellow-50 text-yellow-800 border-yellow-200';
      default:
        return 'bg-blue-50 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`transform transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className={`border-b ${getNotificationStyles(currentNotification.type)}`}>
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Image
                    src={currentNotification.icon}
                    alt="Notification Icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">{currentNotification.message}</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-xs text-gray-500">
                    {notifications.length} more notification{notifications.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="ml-3">
                  <button
                    type="button"
                    className="inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2"
                    onClick={handleClose}
                  >
                    <span className="sr-only">Dismiss</span>
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 