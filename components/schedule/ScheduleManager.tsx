import React, { useState } from 'react';
import {
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaPlus,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';

export interface ScheduleEvent {
  id: string;
  title: string;
  date: string;
  type: 'meeting' | 'deadline' | 'milestone';
  description: string;
  priority?: 'low' | 'medium' | 'high';
  duration?: string;
  location?: string;
  participants?: string[];
}

interface ScheduleManagerProps {
  events: ScheduleEvent[];
  onAddEvent: (event: Omit<ScheduleEvent, 'id'>) => void;
  onEditEvent: (event: ScheduleEvent) => void;
  onDeleteEvent: (eventId: string) => void;
  userType: 'client' | 'freelancer';
}

const ScheduleManager: React.FC<ScheduleManagerProps> = ({
  events,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  userType,
}) => {
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ScheduleEvent | null>(null);
  const [newEvent, setNewEvent] = useState<Omit<ScheduleEvent, 'id'>>({
    title: '',
    date: '',
    type: 'meeting',
    description: '',
    priority: 'medium',
    duration: '',
    location: '',
    participants: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      onEditEvent({ ...editingEvent, ...newEvent });
      setEditingEvent(null);
    } else {
      onAddEvent(newEvent);
    }
    setIsAddingEvent(false);
    setNewEvent({
      title: '',
      date: '',
      type: 'meeting',
      description: '',
      priority: 'medium',
      duration: '',
      location: '',
      participants: [],
    });
  };

  const handleEdit = (event: ScheduleEvent) => {
    setEditingEvent(event);
    setNewEvent({
      title: event.title,
      date: event.date,
      type: event.type,
      description: event.description,
      priority: event.priority || 'medium',
      duration: event.duration || '',
      location: event.location || '',
      participants: event.participants || [],
    });
    setIsAddingEvent(true);
  };

  const renderEventForm = () => (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">
        {editingEvent ? 'Edit Event' : 'Add New Event'}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input
            type="datetime-local"
            value={newEvent.date}
            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Type</label>
          <select
            value={newEvent.type}
            onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as ScheduleEvent['type'] })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="meeting">Meeting</option>
            <option value="deadline">Deadline</option>
            <option value="milestone">Milestone</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Priority</label>
          <select
            value={newEvent.priority}
            onChange={(e) => setNewEvent({ ...newEvent, priority: e.target.value as ScheduleEvent['priority'] })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={newEvent.description}
            onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Duration</label>
          <input
            type="text"
            value={newEvent.duration}
            onChange={(e) => setNewEvent({ ...newEvent, duration: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="e.g., 1 hour"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            value={newEvent.location}
            onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="e.g., Zoom Meeting"
          />
        </div>
      </div>
      <div className="mt-4 flex justify-end space-x-2">
        <button
          type="button"
          onClick={() => {
            setIsAddingEvent(false);
            setEditingEvent(null);
          }}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          {editingEvent ? 'Update Event' : 'Add Event'}
        </button>
      </div>
    </form>
  );

  const renderEventList = () => (
    <div className="grid gap-4">
      {events.map((event) => (
        <div key={event.id} className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`p-2 rounded-full mr-4 ${
                event.type === 'meeting' ? 'bg-blue-100' :
                event.type === 'deadline' ? 'bg-red-100' :
                'bg-green-100'
              }`}>
                {event.type === 'meeting' ? <FaCalendarAlt /> :
                 event.type === 'deadline' ? <FaClock /> :
                 <FaCheckCircle />}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <p className="text-sm text-gray-500">{event.date}</p>
                  {event.duration && (
                    <p className="text-sm text-gray-500">Duration: {event.duration}</p>
                  )}
                  {event.location && (
                    <p className="text-sm text-gray-500">Location: {event.location}</p>
                  )}
                  {event.priority && (
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      event.priority === 'high' ? 'bg-red-100 text-red-800' :
                      event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {event.priority.charAt(0).toUpperCase() + event.priority.slice(1)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(event)}
                className="p-2 text-gray-600 hover:text-blue-600"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => onDeleteEvent(event.id)}
                className="p-2 text-gray-600 hover:text-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Schedule</h2>
        <button
          onClick={() => setIsAddingEvent(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <FaPlus className="mr-2" /> Add Event
        </button>
      </div>

      {isAddingEvent && renderEventForm()}
      {renderEventList()}
    </div>
  );
};

export default ScheduleManager; 