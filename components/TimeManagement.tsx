import React from 'react';

interface TimeManagementProps {
  availability: string;
  preferredWorkingHours: string;
  timezone: string;
  workDays: string[];
  maxHoursPerWeek: number;
  onChange: (field: string, value: any) => void;
}

const TimeManagement: React.FC<TimeManagementProps> = ({
  availability,
  preferredWorkingHours,
  timezone,
  workDays,
  maxHoursPerWeek,
  onChange,
}) => {
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleWorkDayChange = (day: string) => {
    const newWorkDays = workDays.includes(day)
      ? workDays.filter(d => d !== day)
      : [...workDays, day];
    onChange('workDays', newWorkDays);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">Availability</label>
        <select
          value={availability}
          onChange={(e) => onChange('availability', e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Preferred Working Hours</label>
        <input
          type="text"
          value={preferredWorkingHours}
          onChange={(e) => onChange('preferredWorkingHours', e.target.value)}
          placeholder="e.g., 9 AM - 5 PM"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Timezone</label>
        <select
          value={timezone}
          onChange={(e) => onChange('timezone', e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="UTC">UTC</option>
          <option value="EST">Eastern Time (EST)</option>
          <option value="CST">Central Time (CST)</option>
          <option value="MST">Mountain Time (MST)</option>
          <option value="PST">Pacific Time (PST)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Work Days</label>
        <div className="mt-2 space-y-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="flex items-center">
              <input
                type="checkbox"
                checked={workDays.includes(day)}
                onChange={() => handleWorkDayChange(day)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label className="ml-2 block text-sm text-gray-900">{day}</label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Maximum Hours Per Week</label>
        <input
          type="number"
          value={maxHoursPerWeek}
          onChange={(e) => onChange('maxHoursPerWeek', parseInt(e.target.value))}
          min="1"
          max="168"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
    </div>
  );
};

export default TimeManagement; 