import React, { useState } from 'react';
import { VCardData } from '../../types';
import { Briefcase, Building, ChevronDown, ChevronUp, Globe, Mail, MapPin, Phone, User } from 'lucide-react';

interface Props {
  data: VCardData;
  onChange: (data: VCardData) => void;
}

export const VCardForm: React.FC<Props> = ({ data, onChange }) => {
  const [showAddress, setShowAddress] = useState(false);

  const handleChange = (field: keyof VCardData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            First Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4 text-indigo-500" />
            </div>
            <input
              type="text"
              placeholder="John"
              value={data.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Last Name
          </label>
          <input
            type="text"
            placeholder="Doe"
            value={data.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="block w-full px-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Company / Organization
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Building className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Acme Corp"
              value={data.organization}
              onChange={(e) => handleChange('organization', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Job Title
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Briefcase className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Product Manager"
              value={data.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Mobile Phone
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+1 555-0199"
              value={data.phoneMobile}
              onChange={(e) => handleChange('phoneMobile', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Email
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              placeholder="john@acme.com"
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Website
        </label>
        <div className="relative rounded-lg shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Globe className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="https://johndoe.com"
            value={data.website}
            onChange={(e) => handleChange('website', e.target.value)}
            className="block w-full pl-9 pr-3 py-2 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
          />
        </div>
      </div>

      {/* Address Toggle */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAddress(!showAddress)}
          className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 text-left text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-500" /> Physical Address (Optional)
          </span>
          {showAddress ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showAddress && (
          <div className="p-3 space-y-3 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
            <input
              type="text"
              placeholder="Street Address"
              value={data.street}
              onChange={(e) => handleChange('street', e.target.value)}
              className="block w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="City"
                value={data.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="block w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="State / Province"
                value={data.state}
                onChange={(e) => handleChange('state', e.target.value)}
                className="block w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="ZIP / Postal Code"
                value={data.zip}
                onChange={(e) => handleChange('zip', e.target.value)}
                className="block w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Country"
                value={data.country}
                onChange={(e) => handleChange('country', e.target.value)}
                className="block w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-white"
              />
            </div>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Note / Bio
        </label>
        <textarea
          rows={2}
          placeholder="e.g. Scanned at Tech Conference 2026"
          value={data.note}
          onChange={(e) => handleChange('note', e.target.value)}
          className="block w-full p-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
        />
      </div>
    </div>
  );
};
