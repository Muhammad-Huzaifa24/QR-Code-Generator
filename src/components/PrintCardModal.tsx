import React, { useRef, useState } from 'react';
import { QRCustomization, QRType } from '../types';
import { Printer, X, Wifi, User, QrCode } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  payload: string;
  qrType: QRType;
  customization: QRCustomization;
  formData: any;
}

export const PrintCardModal: React.FC<Props> = ({
  isOpen,
  onClose,
  payload,
  qrType,
  customization,
  formData,
}) => {
  const [template, setTemplate] = useState<'wifi' | 'business' | 'minimal'>('minimal');
  const [cardTitle, setCardTitle] = useState('Scan with Phone Camera');
  const [cardSubtitle, setCardSubtitle] = useState('No app required');

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-white">
            <Printer className="w-5 h-5 text-indigo-500" />
            <span>Printable QR Code Display Card</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Template Style Selector */}
          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl max-w-md mx-auto">
            <button
              type="button"
              onClick={() => setTemplate('minimal')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium ${
                template === 'minimal'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Minimal Frame
            </button>
            <button
              type="button"
              onClick={() => setTemplate('wifi')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium ${
                template === 'wifi'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Wi-Fi Table Card
            </button>
            <button
              type="button"
              onClick={() => setTemplate('business')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium ${
                template === 'business'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Contact Badge
            </button>
          </div>

          {/* Editable Captions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto text-left">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Header Title
              </label>
              <input
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Sub-caption
              </label>
              <input
                type="text"
                value={cardSubtitle}
                onChange={(e) => setCardSubtitle(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border rounded-lg"
              />
            </div>
          </div>

          {/* PRINTABLE AREA */}
          <div className="p-4 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-center">
            <div
              id="printable-area"
              className="bg-white text-slate-900 p-8 rounded-2xl shadow-xl w-full max-w-sm flex flex-col items-center text-center border-2 border-slate-900"
            >
              {template === 'wifi' ? (
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-center gap-2 text-indigo-600">
                    <Wifi className="w-6 h-6" />
                    <span className="font-bold text-lg uppercase tracking-wider">Free Wi-Fi</span>
                  </div>
                  <h3 className="font-bold text-xl">{cardTitle || 'Scan to Connect'}</h3>

                  {/* QR Image Placeholder / Rendered preview */}
                  <div className="p-4 bg-slate-50 rounded-xl border flex items-center justify-center my-2">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                        payload
                      )}&size=200x200&color=${customization.fgColor.replace('#', '')}`}
                      alt="Print QR"
                      className="w-44 h-44 object-contain"
                    />
                  </div>

                  <div className="bg-slate-100 p-3 rounded-lg text-xs space-y-1">
                    <p className="text-slate-500 font-medium">Network SSID:</p>
                    <p className="font-bold text-slate-900 text-sm font-mono">
                      {formData?.ssid || 'Guest_Network'}
                    </p>
                    {formData?.password && (
                      <p className="text-slate-600 font-mono text-[11px] pt-1">
                        Password: {formData.password}
                      </p>
                    )}
                  </div>
                </div>
              ) : template === 'business' ? (
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-center gap-2 text-indigo-600">
                    <User className="w-6 h-6" />
                    <span className="font-bold text-base uppercase tracking-wider">Contact Details</span>
                  </div>
                  <h3 className="font-bold text-xl">
                    {formData?.firstName || 'John'} {formData?.lastName || 'Doe'}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    {formData?.title || 'Professional'} {formData?.organization ? `at ${formData.organization}` : ''}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-xl border flex items-center justify-center my-2">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                        payload
                      )}&size=200x200&color=${customization.fgColor.replace('#', '')}`}
                      alt="Print QR"
                      className="w-44 h-44 object-contain"
                    />
                  </div>

                  <p className="text-xs text-slate-500">{cardSubtitle || 'Scan to save contact card'}</p>
                </div>
              ) : (
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-center gap-2 text-indigo-600">
                    <QrCode className="w-6 h-6" />
                    <span className="font-bold text-sm uppercase tracking-wider">{cardTitle}</span>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border flex items-center justify-center my-2">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                        payload
                      )}&size=200x200&color=${customization.fgColor.replace('#', '')}`}
                      alt="Print QR"
                      className="w-48 h-48 object-contain"
                    />
                  </div>

                  <p className="text-xs font-medium text-slate-600">{cardSubtitle}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-950">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md"
          >
            <Printer className="w-4 h-4" /> Print Card
          </button>
        </div>
      </div>
    </div>
  );
};
