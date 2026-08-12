import React from 'react';
import { EventData } from '../../types';
import { Calendar, Clock, MapPin, User } from 'lucide-react';

interface Props {
  data: EventData;
  onChange: (data: EventData) => void;
}

export const EventForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof EventData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Event Title <span className="text-rose-500">*</span>
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Calendar className="w-5 h-5 text-indigo-500" />
          </div>
          <input
            type="text"
            placeholder="e.g. Product Launch Party"
            value={data.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Event Location
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <MapPin className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Grand Ballroom or Zoom Link"
            value={data.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="block w-full pl-9 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-indigo-500" /> Start Date & Time
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={data.startDate}
              onChange={(e) => handleChange('startDate', e.target.value)}
              className="px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
            />
            <input
              type="time"
              value={data.startTime}
              onChange={(e) => handleChange('startTime', e.target.value)}
              className="px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-indigo-500" /> End Date & Time
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={data.endDate}
              onChange={(e) => handleChange('endDate', e.target.value)}
              className="px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
            />
            <input
              type="time"
              value={data.endTime}
              onChange={(e) => handleChange('endTime', e.target.value)}
              className="px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Organizer Name / Email
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="events@company.com"
              value={data.organizer}
              onChange={(e) => handleChange('organizer', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Description
          </label>
          <input
            type="text"
            placeholder="Keynote speech and networking drinks"
            value={data.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="block w-full px-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>
    </div>
  );
};
