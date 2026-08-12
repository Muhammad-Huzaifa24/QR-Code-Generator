import React from 'react';
import { History, Moon, QrCode, ScanLine, Sun, Sparkles } from 'lucide-react';

interface Props {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenScanner: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  onSelectPresetTemplate: (presetName: string) => void;
}

export const Navbar: React.FC<Props> = ({
  darkMode,
  onToggleDarkMode,
  onOpenScanner,
  onOpenHistory,
  historyCount,
  onSelectPresetTemplate,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
              QR Studio <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">PRO</span>
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Generate & customize vector QR codes instantly
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Presets Dropdown */}
          <div className="hidden md:flex items-center gap-1 text-xs text-slate-500">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <select
              onChange={(e) => {
                if (e.target.value) {
                  onSelectPresetTemplate(e.target.value);
                  e.target.value = '';
                }
              }}
              defaultValue=""
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="" disabled>
                ⚡ Quick Presets...
              </option>
              <option value="guest_wifi">Guest Wi-Fi Network</option>
              <option value="business_vcard">Digital Business Card</option>
              <option value="google_review">Google Review Link</option>
              <option value="event_invite">Party / Event Ticket</option>
              <option value="whatsapp_chat">WhatsApp Direct Chat</option>
            </select>
          </div>

          {/* Scanner Modal Trigger */}
          <button
            type="button"
            onClick={onOpenScanner}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium transition-all"
            title="Scan or Decode QR code image"
          >
            <ScanLine className="w-4 h-4 text-indigo-500" />
            <span className="hidden sm:inline">Scan / Decode</span>
          </button>

          {/* History Button */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium transition-all"
            title="Saved QR Codes"
          >
            <History className="w-4 h-4 text-indigo-500" />
            <span className="hidden sm:inline">Saved</span>
            {historyCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                {historyCount}
              </span>
            )}
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
