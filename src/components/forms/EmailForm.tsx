import React from 'react';
import { EmailData } from '../../types';
import { Mail } from 'lucide-react';

interface Props {
  data: EmailData;
  onChange: (data: EmailData) => void;
}

export const EmailForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof EmailData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Recipient Email Address <span className="text-rose-500">*</span>
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Mail className="w-5 h-5 text-indigo-500" />
          </div>
          <input
            type="email"
            placeholder="support@example.com"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Email Subject Line
        </label>
        <input
          type="text"
          placeholder="e.g. Inquiry about product"
          value={data.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          className="block w-full px-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Email Body Text
        </label>
        <textarea
          rows={3}
          placeholder="Type default email message..."
          value={data.body}
          onChange={(e) => handleChange('body', e.target.value)}
          className="block w-full p-3 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
        />
      </div>
    </div>
  );
};
