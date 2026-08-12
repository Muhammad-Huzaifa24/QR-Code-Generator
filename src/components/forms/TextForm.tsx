import React from 'react';
import { TextData } from '../../types';
import { FileText } from 'lucide-react';

interface Props {
  data: TextData;
  onChange: (data: TextData) => void;
}

export const TextForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Text Content <span className="text-rose-500">*</span>
        </label>
        <span className="text-xs text-slate-500 font-mono">
          {data.text ? data.text.length : 0} characters
        </span>
      </div>

      <div className="relative rounded-lg shadow-xs">
        <textarea
          rows={5}
          placeholder="Type or paste any text message, coupon code, instructions, or notes..."
          value={data.text}
          onChange={(e) => onChange({ text: e.target.value })}
          className="block w-full p-3 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
        />
      </div>
      <p className="text-xs text-slate-500">
        Supports multi-line messages. Shorter text results in simpler, easier-to-scan QR codes.
      </p>
    </div>
  );
};
