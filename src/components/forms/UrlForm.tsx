import React from 'react';
import { UrlData } from '../../types';
import { Globe, Link2, Tag } from 'lucide-react';

interface Props {
  data: UrlData;
  onChange: (data: UrlData) => void;
}

export const UrlForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (field: keyof UrlData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Website URL <span className="text-rose-500">*</span>
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Globe className="w-5 h-5" />
          </div>
          <input
            type="url"
            placeholder="https://example.com or mysite.com"
            value={data.url}
            onChange={(e) => handleChange('url', e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Will automatically prefix with https:// if omitted.
        </p>
      </div>

      {/* Optional UTM Builder Toggle */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={data.addUtm}
            onChange={(e) => handleChange('addUtm', e.target.checked)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
          />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-indigo-500" /> Add UTM Tracking Parameters
          </span>
        </label>

        {data.addUtm && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Campaign Source
              </label>
              <input
                type="text"
                placeholder="qr_code"
                value={data.utmSource}
                onChange={(e) => handleChange('utmSource', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Campaign Medium
              </label>
              <input
                type="text"
                placeholder="print"
                value={data.utmMedium}
                onChange={(e) => handleChange('utmMedium', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Campaign Name
              </label>
              <input
                type="text"
                placeholder="summer_sale"
                value={data.utmCampaign}
                onChange={(e) => handleChange('utmCampaign', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
