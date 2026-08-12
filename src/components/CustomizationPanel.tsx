import React, { useRef, useState } from 'react';
import { DotStyle, CornerEyeStyle, QRCustomization } from '../types';
import { PRESET_LOGOS } from '../utils/presetLogos';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Palette,
  Layers,
  Sliders,
  Trash2,
  Upload,
  ShieldAlert,
} from 'lucide-react';

interface Props {
  customization: QRCustomization;
  onChange: (customization: QRCustomization) => void;
}

const PRESET_COLOR_PALETTES = [
  { name: 'Classic Monokai', fg: '#000000', bg: '#ffffff' },
  { name: 'Ocean Blue', fg: '#0284c7', bg: '#f0f9ff' },
  { name: 'Emerald', fg: '#059669', bg: '#ecfdf5' },
  { name: 'Midnight Violet', fg: '#4c1d95', bg: '#f5f3ff' },
  { name: 'Sunset Crimson', fg: '#be123c', bg: '#fff1f2' },
  { name: 'Dark Luxe', fg: '#f8fafc', bg: '#0f172a' },
  { name: 'Royal Gold', fg: '#b45309', bg: '#fffbeb' },
];

export const CustomizationPanel: React.FC<Props> = ({ customization, onChange }) => {
  const [activeTab, setActiveTab] = useState<'colors' | 'shapes' | 'logo' | 'options'>('colors');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const update = (patch: Partial<QRCustomization>) => {
    onChange({ ...customization, ...patch });
  };

  const handleCustomLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Logo file size must be under 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          update({
            logoType: 'custom',
            customLogoUrl: event.target.result as string,
            errorCorrectionLevel: 'H', // Upgrade to High for safety
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
      {/* Accordion Tabs Header */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-1.5 gap-1 overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveTab('colors')}
          className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'colors'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Palette className="w-3.5 h-3.5" /> Colors & Gradients
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('shapes')}
          className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'shapes'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Shapes & Eyes
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('logo')}
          className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'logo'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" /> Logo & Icon Overlay
          {customization.logoType !== 'none' && (
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('options')}
          className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'options'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" /> Resolution & Settings
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="p-4 space-y-4">
        {/* TAB 1: COLORS */}
        {activeTab === 'colors' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                Color Presets
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRESET_COLOR_PALETTES.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() =>
                      update({ fgColor: p.fg, bgColor: p.bg, bgTransparent: false })
                    }
                    className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-medium bg-slate-50 dark:bg-slate-900"
                  >
                    <div className="flex -space-x-1">
                      <div
                        className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                        style={{ backgroundColor: p.fg }}
                      ></div>
                      <div
                        className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                        style={{ backgroundColor: p.bg }}
                      ></div>
                    </div>
                    <span className="truncate text-slate-700 dark:text-slate-300">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              {/* Foreground Color */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Foreground Color (QR Modules)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customization.fgColor}
                    onChange={(e) => update({ fgColor: e.target.value })}
                    className="w-9 h-9 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer bg-white"
                  />
                  <input
                    type="text"
                    value={customization.fgColor}
                    onChange={(e) => update({ fgColor: e.target.value })}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono uppercase bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Background Color */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Background Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    disabled={customization.bgTransparent}
                    value={customization.bgColor}
                    onChange={(e) => update({ bgColor: e.target.value })}
                    className="w-9 h-9 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer bg-white disabled:opacity-40"
                  />
                  <input
                    type="text"
                    disabled={customization.bgTransparent}
                    value={customization.bgColor}
                    onChange={(e) => update({ bgColor: e.target.value })}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono uppercase bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white disabled:opacity-40"
                  />
                </div>
                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customization.bgTransparent}
                    onChange={(e) => update({ bgTransparent: e.target.checked })}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    Transparent Background (PNG/SVG)
                  </span>
                </label>
              </div>
            </div>

            {/* Gradient Foreground Options */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customization.useGradient}
                  onChange={(e) => update({ useGradient: e.target.checked })}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Enable Linear Gradient Foreground
                </span>
              </label>

              {customization.useGradient && (
                <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs text-slate-600 dark:text-slate-400">
                      Gradient Secondary Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customization.gradientColor2 || '#6366f1'}
                        onChange={(e) => update({ gradientColor2: e.target.value })}
                        className="w-7 h-7 p-0.5 rounded-md border cursor-pointer"
                      />
                      <span className="text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
                        {customization.gradientColor2 || '#6366f1'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Gradient Angle</span>
                      <span>{customization.gradientAngle || 45}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="15"
                      value={customization.gradientAngle || 45}
                      onChange={(e) => update({ gradientAngle: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SHAPES & EYES */}
        {activeTab === 'shapes' && (
          <div className="space-y-4">
            {/* Dot Pattern Styles */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                QR Module Body Pattern
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['square', 'rounded', 'dots', 'classy'] as DotStyle[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => update({ dotStyle: style })}
                    className={`flex flex-col items-center p-2.5 rounded-xl border text-xs font-medium transition-all ${
                      customization.dotStyle === style
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-8 h-8 flex items-center justify-center mb-1">
                      {style === 'square' && (
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-3 h-3 bg-current"></div>
                          <div className="w-3 h-3 bg-current"></div>
                          <div className="w-3 h-3 bg-current"></div>
                          <div className="w-3 h-3 bg-current"></div>
                        </div>
                      )}
                      {style === 'rounded' && (
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-3 h-3 bg-current rounded-xs"></div>
                          <div className="w-3 h-3 bg-current rounded-xs"></div>
                          <div className="w-3 h-3 bg-current rounded-xs"></div>
                          <div className="w-3 h-3 bg-current rounded-xs"></div>
                        </div>
                      )}
                      {style === 'dots' && (
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-3 h-3 bg-current rounded-full"></div>
                          <div className="w-3 h-3 bg-current rounded-full"></div>
                          <div className="w-3 h-3 bg-current rounded-full"></div>
                          <div className="w-3 h-3 bg-current rounded-full"></div>
                        </div>
                      )}
                      {style === 'classy' && (
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-3 h-3 bg-current rounded-tl-md rounded-br-md"></div>
                          <div className="w-3 h-3 bg-current rounded-tl-md rounded-br-md"></div>
                          <div className="w-3 h-3 bg-current rounded-tl-md rounded-br-md"></div>
                          <div className="w-3 h-3 bg-current rounded-tl-md rounded-br-md"></div>
                        </div>
                      )}
                    </div>
                    <span className="capitalize">{style}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Corner Eye Frames */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                Corner Eye Frame Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['square', 'rounded', 'circle'] as CornerEyeStyle[]).map((cStyle) => (
                  <button
                    key={cStyle}
                    type="button"
                    onClick={() => update({ cornerStyle: cStyle })}
                    className={`flex flex-col items-center p-2.5 rounded-xl border text-xs font-medium transition-all ${
                      customization.cornerStyle === cStyle
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-7 h-7 flex items-center justify-center mb-1">
                      {cStyle === 'square' && (
                        <div className="w-6 h-6 border-2 border-current p-1">
                          <div className="w-full h-full bg-current"></div>
                        </div>
                      )}
                      {cStyle === 'rounded' && (
                        <div className="w-6 h-6 border-2 border-current rounded-md p-1">
                          <div className="w-full h-full bg-current rounded-xs"></div>
                        </div>
                      )}
                      {cStyle === 'circle' && (
                        <div className="w-6 h-6 border-2 border-current rounded-full p-1">
                          <div className="w-full h-full bg-current rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <span className="capitalize">{cStyle}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LOGO & ICON OVERLAY */}
        {activeTab === 'logo' && (
          <div className="space-y-4">
            {/* Logo Selector Header */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Center Logo / Brand Icon
              </span>
              {customization.logoType !== 'none' && (
                <button
                  type="button"
                  onClick={() =>
                    update({
                      logoType: 'none',
                      presetIcon: '',
                      customLogoUrl: '',
                    })
                  }
                  className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-600"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove Logo
                </button>
              )}
            </div>

            {/* Custom Logo Upload Box */}
            <div className="p-3 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                onChange={handleCustomLogoUpload}
                className="hidden"
              />
              {customization.logoType === 'custom' && customization.customLogoUrl ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={customization.customLogoUrl}
                      alt="Custom logo preview"
                      className="w-10 h-10 object-contain rounded-lg border bg-white p-1"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                        Custom Logo Uploaded
                      </p>
                      <p className="text-[10px] text-slate-500">Auto error-correction enabled</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2.5 py-1 text-xs font-medium bg-white dark:bg-slate-800 border rounded-lg hover:bg-slate-100"
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
                >
                  <Upload className="w-4 h-4" /> Upload Custom Logo (PNG / JPG / SVG)
                </button>
              )}
            </div>

            {/* Preset Brand Icons Grid */}
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                Or Select Built-in Preset Icon
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-44 overflow-y-auto pr-1">
                {PRESET_LOGOS.map((logo) => {
                  const isSelected =
                    customization.logoType === 'preset' && customization.presetIcon === logo.id;
                  return (
                    <button
                      key={logo.id}
                      type="button"
                      onClick={() =>
                        update({
                          logoType: 'preset',
                          presetIcon: logo.id,
                          errorCorrectionLevel: 'H',
                        })
                      }
                      title={logo.name}
                      className={`relative flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/30'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <img src={logo.svgDataUrl} alt={logo.name} className="w-6 h-6 object-contain" />
                      <span className="text-[9px] text-slate-600 dark:text-slate-400 mt-1 truncate w-full text-center">
                        {logo.name}
                      </span>
                      {isSelected && (
                        <span className="absolute top-1 right-1 w-3 h-3 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[8px]">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Logo Settings Controls */}
            {customization.logoType !== 'none' && (
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
                    <span>Logo Size</span>
                    <span>{customization.logoSize || 20}%</span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="28"
                    step="1"
                    value={customization.logoSize || 20}
                    onChange={(e) => update({ logoSize: parseInt(e.target.value) })}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={customization.logoPadding}
                    onChange={(e) => update({ logoPadding: e.target.checked })}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300">
                    Add White Background Shield behind logo (Recommended for clear scanning)
                  </span>
                </label>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: RESOLUTION & SETTINGS */}
        {activeTab === 'options' && (
          <div className="space-y-4">
            {/* Error Correction Level */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Error Correction Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { level: 'L', name: 'Low (7%)' },
                  { level: 'M', name: 'Medium (15%)' },
                  { level: 'Q', name: 'Quartile (25%)' },
                  { level: 'H', name: 'High (30%)' },
                ].map((ec) => (
                  <button
                    key={ec.level}
                    type="button"
                    onClick={() => update({ errorCorrectionLevel: ec.level as any })}
                    className={`py-2 px-1 rounded-lg border text-center transition-all ${
                      customization.errorCorrectionLevel === ec.level
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-semibold">{ec.level}</div>
                    <div className="text-[9px] text-slate-500">{ec.name.split(' ')[1]}</div>
                  </button>
                ))}
              </div>
              {customization.logoType !== 'none' && (
                <p className="mt-1.5 text-[11px] text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> Level 'H' is automatically enforced because a center logo is active.
                </p>
              )}
            </div>

            {/* Quiet Zone / Margin */}
            <div>
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Quiet Zone / Border Padding</span>
                <span>{customization.margin} modules</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                step="1"
                value={customization.margin}
                onChange={(e) => update({ margin: parseInt(e.target.value) })}
                className="w-full accent-indigo-600"
              />
            </div>

            {/* Export Resolution Size */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Download Image Resolution
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { px: 300, label: '300px', desc: 'Web' },
                  { px: 600, label: '600px', desc: 'Standard' },
                  { px: 1200, label: '1200px', desc: 'Print Ready' },
                  { px: 2400, label: '2400px', desc: 'Ultra HD' },
                ].map((s) => (
                  <button
                    key={s.px}
                    type="button"
                    onClick={() => update({ size: s.px })}
                    className={`py-2 px-1 rounded-lg border text-center transition-all ${
                      customization.size === s.px
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs">{s.label}</div>
                    <div className="text-[9px] text-slate-500">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
