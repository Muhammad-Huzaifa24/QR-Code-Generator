import React, { useEffect, useState } from 'react';
import { CustomizationPanel } from './components/CustomizationPanel';
import { EmailForm } from './components/forms/EmailForm';
import { EventForm } from './components/forms/EventForm';
import { LocationForm } from './components/forms/LocationForm';
import { PhoneForm } from './components/forms/PhoneForm';
import { TextForm } from './components/forms/TextForm';
import { UrlForm } from './components/forms/UrlForm';
import { VCardForm } from './components/forms/VCardForm';
import { WifiForm } from './components/forms/WifiForm';
import { HistoryDrawer } from './components/HistoryDrawer';
import { Navbar } from './components/Navbar';
import { PrintCardModal } from './components/PrintCardModal';
import { QRPreview } from './components/QRPreview';
import { QRScannerModal } from './components/QRScannerModal';
import { QRTypeSelector } from './components/QRTypeSelector';
import {
  EmailData,
  EventData,
  LocationData,
  PhoneData,
  QRCustomization,
  QRFormDataMap,
  QRType,
  SavedQRCode,
  TextData,
  UrlData,
  VCardData,
  WifiData,
} from './types';
import { generateQRPayload } from './utils/qrPayload';
import { Sparkles, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';

const INITIAL_CUSTOMIZATION: QRCustomization = {
  fgColor: '#000000',
  bgColor: '#ffffff',
  bgTransparent: false,
  useGradient: false,
  gradientColor2: '#6366f1',
  gradientAngle: 45,
  dotStyle: 'square',
  cornerStyle: 'square',
  logoType: 'none',
  presetIcon: '',
  customLogoUrl: '',
  logoSize: 20,
  logoPadding: true,
  errorCorrectionLevel: 'M',
  margin: 2,
  size: 600,
};

const INITIAL_FORM_DATA: QRFormDataMap = {
  url: {
    url: 'https://github.com',
    addUtm: false,
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
  },
  text: {
    text: 'Welcome to QR Studio Pro! Scan to read message.',
  },
  wifi: {
    ssid: 'MyHomeWiFi_5G',
    password: 'SecretPassword123',
    encryption: 'WPA',
    hidden: false,
  },
  phone: {
    mode: 'phone',
    countryCode: '+1',
    phoneNumber: '5550199',
    message: 'Hi! I scanned your QR code.',
  },
  email: {
    email: 'contact@example.com',
    subject: 'Inquiry from QR Code',
    body: 'Hello, I would like more information.',
  },
  location: {
    mode: 'search',
    address: 'Times Square, New York, NY',
    latitude: '40.7580',
    longitude: '-73.9855',
  },
  vcard: {
    firstName: 'Alex',
    lastName: 'Morgan',
    organization: 'Innovate Tech',
    title: 'Product Lead',
    phoneMobile: '+1 555-0199',
    phoneWork: '',
    email: 'alex@innovate.com',
    website: 'https://innovate.com',
    street: '100 Tech Blvd',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    country: 'USA',
    note: 'Met at Tech Conference 2026',
  },
  event: {
    title: 'Annual Tech Summit 2026',
    location: 'Convention Center, SF',
    startDate: '2026-09-15',
    startTime: '09:00',
    endDate: '2026-09-15',
    endTime: '17:00',
    description: 'Keynote speeches and product launches.',
    organizer: 'events@techsummit.com',
  },
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [selectedType, setSelectedType] = useState<QRType>('url');
  const [customization, setCustomization] = useState<QRCustomization>(INITIAL_CUSTOMIZATION);
  const [formData, setFormData] = useState<QRFormDataMap>(INITIAL_FORM_DATA);

  // Modals / Drawers State
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Saved codes in localStorage
  const [savedCodes, setSavedCodes] = useState<SavedQRCode[]>(() => {
    try {
      const raw = localStorage.getItem('qr_generator_saved_codes');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Sync dark mode class with html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync savedCodes with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('qr_generator_saved_codes', JSON.stringify(savedCodes));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [savedCodes]);

  // Current active payload string
  const currentPayload = generateQRPayload(selectedType, formData[selectedType]);

  // Handle Form Data Change
  const handleFormDataChange = (data: any) => {
    setFormData((prev) => ({
      ...prev,
      [selectedType]: data,
    }));
  };

  // Save Current QR Code to History
  const handleSaveToHistory = () => {
    let title = `${selectedType.toUpperCase()} Code`;
    if (selectedType === 'url') title = (formData.url as UrlData).url || 'Website Link';
    else if (selectedType === 'wifi') title = `Wi-Fi: ${(formData.wifi as WifiData).ssid}`;
    else if (selectedType === 'vcard')
      title = `${(formData.vcard as VCardData).firstName} ${(formData.vcard as VCardData).lastName}`;
    else if (selectedType === 'event') title = (formData.event as EventData).title || 'Event Card';

    const newItem: SavedQRCode = {
      id: Date.now().toString(),
      createdAt: Date.now(),
      title,
      type: selectedType,
      payload: currentPayload,
      customization,
      formData: formData[selectedType],
    };

    setSavedCodes((prev) => [newItem, ...prev.filter((i) => i.payload !== currentPayload)]);
  };

  // Delete saved item
  const handleDeleteCode = (id: string) => {
    setSavedCodes((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear all saved items
  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all saved QR codes?')) {
      setSavedCodes([]);
    }
  };

  // Load a saved code into editor
  const handleLoadCode = (saved: SavedQRCode) => {
    setSelectedType(saved.type);
    if (saved.customization) setCustomization(saved.customization);
    if (saved.formData) {
      setFormData((prev) => ({
        ...prev,
        [saved.type]: saved.formData,
      }));
    }
  };

  // Quick preset loader
  const handleSelectPresetTemplate = (presetName: string) => {
    if (presetName === 'guest_wifi') {
      setSelectedType('wifi');
      setFormData((prev) => ({
        ...prev,
        wifi: {
          ssid: 'CoffeeShop_Guest_WiFi',
          password: 'EnjoyYourCoffee!',
          encryption: 'WPA',
          hidden: false,
        },
      }));
      setCustomization((prev) => ({
        ...prev,
        fgColor: '#0284c7',
        bgColor: '#f0f9ff',
        logoType: 'preset',
        presetIcon: 'wifi',
        dotStyle: 'rounded',
        cornerStyle: 'rounded',
        errorCorrectionLevel: 'H',
      }));
    } else if (presetName === 'business_vcard') {
      setSelectedType('vcard');
      setFormData((prev) => ({
        ...prev,
        vcard: {
          firstName: 'Sarah',
          lastName: 'Jenkins',
          organization: 'Aura Design Studio',
          title: 'Creative Director',
          phoneMobile: '+1 (555) 234-5678',
          phoneWork: '+1 (555) 888-0000',
          email: 'sarah@auradesign.com',
          website: 'https://auradesign.com',
          street: '450 Market Street',
          city: 'San Francisco',
          state: 'CA',
          zip: '94105',
          country: 'USA',
          note: 'Scan for direct contact info & portfolio',
        },
      }));
      setCustomization((prev) => ({
        ...prev,
        fgColor: '#1e293b',
        bgColor: '#ffffff',
        logoType: 'preset',
        presetIcon: 'user',
        dotStyle: 'classy',
        cornerStyle: 'rounded',
        errorCorrectionLevel: 'H',
      }));
    } else if (presetName === 'google_review') {
      setSelectedType('url');
      setFormData((prev) => ({
        ...prev,
        url: {
          url: 'https://g.page/r/example/review',
          addUtm: true,
          utmSource: 'store_counter',
          utmMedium: 'qr_stand',
          utmCampaign: 'review_prompt',
        },
      }));
      setCustomization((prev) => ({
        ...prev,
        fgColor: '#ea4335',
        bgColor: '#fff1f2',
        logoType: 'preset',
        presetIcon: 'globe',
        dotStyle: 'dots',
        cornerStyle: 'circle',
        errorCorrectionLevel: 'H',
      }));
    } else if (presetName === 'event_invite') {
      setSelectedType('event');
      setFormData((prev) => ({
        ...prev,
        event: {
          title: 'Summer Rooftop Product Reveal',
          location: 'Skylight Loft, 5th Ave, NY',
          startDate: '2026-08-25',
          startTime: '18:00',
          endDate: '2026-08-25',
          endTime: '22:00',
          description: 'VIP Launch event with cocktails & product demos.',
          organizer: 'vip@launchparty.com',
        },
      }));
      setCustomization((prev) => ({
        ...prev,
        fgColor: '#059669',
        bgColor: '#ecfdf5',
        logoType: 'preset',
        presetIcon: 'calendar',
        dotStyle: 'rounded',
        cornerStyle: 'rounded',
        errorCorrectionLevel: 'H',
      }));
    } else if (presetName === 'whatsapp_chat') {
      setSelectedType('phone');
      setFormData((prev) => ({
        ...prev,
        phone: {
          mode: 'whatsapp',
          countryCode: '+1',
          phoneNumber: '5550199',
          message: 'Hello! I saw your QR code and would like to ask a question.',
        },
      }));
      setCustomization((prev) => ({
        ...prev,
        fgColor: '#15803d',
        bgColor: '#f0fdf4',
        logoType: 'preset',
        presetIcon: 'whatsapp',
        dotStyle: 'dots',
        cornerStyle: 'rounded',
        errorCorrectionLevel: 'H',
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onOpenScanner={() => setIsScannerOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={savedCodes.length}
        onSelectPresetTemplate={handleSelectPresetTemplate}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Title & Security Banner */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Instant QR Code Generator
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Create high-resolution, customized QR codes for Wi-Fi, contacts, links, locations, and events. 100% private & client-side.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-xs text-indigo-200 shrink-0">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="font-semibold text-white">100% Private & Direct</p>
              <p className="text-[10px] text-slate-300">No user data is stored or tracked</p>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        {/* Workspace Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Input Forms & Customization Options */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Select QR Type */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">1</span>
                  Select QR Content Type
                </h2>
              </div>
              <QRTypeSelector
                selectedType={selectedType}
                onSelectType={(type) => setSelectedType(type)}
              />
            </div>

            {/* 2. Enter Content Information */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs p-5 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">2</span>
                Enter Details
              </h2>

              {selectedType === 'url' && (
                <UrlForm
                  data={formData.url}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'wifi' && (
                <WifiForm
                  data={formData.wifi}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'phone' && (
                <PhoneForm
                  data={formData.phone}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'email' && (
                <EmailForm
                  data={formData.email}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'location' && (
                <LocationForm
                  data={formData.location}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'vcard' && (
                <VCardForm
                  data={formData.vcard}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'event' && (
                <EventForm
                  data={formData.event}
                  onChange={handleFormDataChange}
                />
              )}
              {selectedType === 'text' && (
                <TextForm
                  data={formData.text}
                  onChange={handleFormDataChange}
                />
              )}
            </div>

            {/* 3. Customize QR Appearance */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">3</span>
                Customize Design & Logo
              </h2>
              <CustomizationPanel
                customization={customization}
                onChange={(c) => setCustomization(c)}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Live Preview & Downloads */}
          <div className="lg:col-span-5">
            <QRPreview
              payload={currentPayload}
              qrType={selectedType}
              customization={customization}
              onSaveToHistory={handleSaveToHistory}
              onOpenPrintModal={() => setIsPrintModalOpen(true)}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 QR Studio. Free & open-source client-side QR generator.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>High-res PNG & SVG</span>
            <span>•</span>
            <span>vCard 3.0 & Wi-Fi Spec</span>
            <span>•</span>
            <span>No Expiry</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <QRScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedCodes={savedCodes}
        onLoadCode={handleLoadCode}
        onDeleteCode={handleDeleteCode}
        onClearHistory={handleClearHistory}
      />

      <PrintCardModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        payload={currentPayload}
        qrType={selectedType}
        customization={customization}
        formData={formData[selectedType]}
      />
    </div>
  );
}
