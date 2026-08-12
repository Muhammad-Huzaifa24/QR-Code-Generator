import React from 'react';
import { PhoneData } from '../../types';
import { MessageSquare, Phone, Send } from 'lucide-react';

interface Props {
  data: PhoneData;
  onChange: (data: PhoneData) => void;
}

export const PhoneForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof PhoneData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg max-w-sm">
        <button
          type="button"
          onClick={() => handleChange('mode', 'phone')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all ${
            data.mode === 'phone'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Phone className="w-3.5 h-3.5" /> Phone Call
        </button>
        <button
          type="button"
          onClick={() => handleChange('mode', 'whatsapp')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all ${
            data.mode === 'whatsapp'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Message
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Country Code
          </label>
          <input
            type="text"
            placeholder="+1"
            value={data.countryCode}
            onChange={(e) => handleChange('countryCode', e.target.value)}
            className="block w-full px-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="(555) 000-0000"
              value={data.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              className="block w-full pl-9 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      {data.mode === 'whatsapp' && (
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Prefilled Message (Optional)
          </label>
          <div className="relative rounded-lg">
            <textarea
              rows={3}
              placeholder="Hi! I got your contact from the QR code..."
              value={data.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className="block w-full p-3 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            When scanned, WhatsApp will open with this text pre-typed in chat.
          </p>
        </div>
      )}
    </div>
  );
};
