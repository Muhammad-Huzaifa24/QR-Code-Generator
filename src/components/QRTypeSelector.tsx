import React from 'react';
import { QRType } from '../types';
import {
  Calendar,
  FileText,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  User,
  Wifi,
} from 'lucide-react';

interface Props {
  selectedType: QRType;
  onSelectType: (type: QRType) => void;
}

const TYPES: { id: QRType; label: string; icon: React.FC<{ className?: string }>; description: string }[] = [
  { id: 'url', label: 'Website / URL', icon: Globe, description: 'Links, social profiles, forms' },
  { id: 'wifi', label: 'Wi-Fi Network', icon: Wifi, description: 'Connect without typing password' },
  { id: 'vcard', label: 'Contact / vCard', icon: User, description: 'Save contact to phone address book' },
  { id: 'phone', label: 'Phone / WhatsApp', icon: PhoneCall, description: 'Direct call or WhatsApp chat' },
  { id: 'email', label: 'Email', icon: Mail, description: 'Prefilled recipient & message' },
  { id: 'location', label: 'Location', icon: MapPin, description: 'Google Maps pin & directions' },
  { id: 'event', label: 'Calendar Event', icon: Calendar, description: 'Save event date & details to calendar' },
  { id: 'text', label: 'Plain Text', icon: FileText, description: 'Notes, codes, simple text' },
];

export const QRTypeSelector: React.FC<Props> = ({ selectedType, onSelectType }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      {TYPES.map((typeItem) => {
        const Icon = typeItem.icon;
        const isSelected = selectedType === typeItem.id;
        return (
          <button
            key={typeItem.id}
            type="button"
            onClick={() => onSelectType(typeItem.id)}
            className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all duration-200 ${
              isSelected
                ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500/80 ring-2 ring-indigo-500/30 shadow-xs'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
            }`}
          >
            <div className={`p-2 rounded-lg mb-2 ${
              isSelected
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}>
              <Icon className="w-4 h-4" />
            </div>
            <span className={`text-xs font-semibold leading-tight ${
              isSelected ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-800 dark:text-slate-200'
            }`}>
              {typeItem.label}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
              {typeItem.description}
            </span>
          </button>
        );
      })}
    </div>
  );
};
