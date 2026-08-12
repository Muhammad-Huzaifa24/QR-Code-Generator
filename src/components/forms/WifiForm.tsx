import React, { useState } from 'react';
import { WifiData } from '../../types';
import { Eye, EyeOff, Lock, Wifi } from 'lucide-react';

interface Props {
  data: WifiData;
  onChange: (data: WifiData) => void;
}

export const WifiForm: React.FC<Props> = ({ data, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field: keyof WifiData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Network Name (SSID) <span className="text-rose-500">*</span>
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Wifi className="w-5 h-5 text-indigo-500" />
          </div>
          <input
            type="text"
            placeholder="e.g. MyHomeNetwork_5G"
            value={data.ssid}
            onChange={(e) => handleChange('ssid', e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Encryption Security
          </label>
          <select
            value={data.encryption}
            onChange={(e) => handleChange('encryption', e.target.value)}
            className="block w-full px-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
          >
            <option value="WPA">WPA / WPA2 / WPA3 (Default)</option>
            <option value="WEP">WEP</option>
            <option value="nopass">No Password / Open</option>
          </select>
        </div>

        {data.encryption !== 'nopass' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Wi-Fi Password
            </label>
            <div className="relative rounded-lg shadow-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={data.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="block w-full pl-9 pr-10 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="pt-2">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={data.hidden}
            onChange={(e) => handleChange('hidden', e.target.checked)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
          />
          <span className="text-sm text-slate-700 dark:text-slate-300">
            Hidden Network (SSID broadcast disabled)
          </span>
        </label>
      </div>
    </div>
  );
};
