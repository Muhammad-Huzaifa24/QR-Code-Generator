import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { QRCustomization, QRType } from '../types';
import { PRESET_LOGOS } from '../utils/presetLogos';
import {
  checkColorContrast,
  generateQRSVGString,
  renderQRCodeToCanvas,
} from '../utils/qrRenderer';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Printer,
  QrCode,
  Share2,
  Sparkles,
} from 'lucide-react';

interface Props {
  payload: string;
  qrType: QRType;
  customization: QRCustomization;
  title?: string;
  onSaveToHistory: () => void;
  onOpenPrintModal: () => void;
}

export const QRPreview: React.FC<Props> = ({
  payload,
  qrType,
  customization,
  title,
  onSaveToHistory,
  onOpenPrintModal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loadedLogoImg, setLoadedLogoImg] = useState<HTMLImageElement | null>(null);

  // Load logo image when logo settings change
  useEffect(() => {
    let active = true;
    if (customization.logoType === 'preset' && customization.presetIcon) {
      const logoData = PRESET_LOGOS.find((l) => l.id === customization.presetIcon);
      if (logoData) {
        const img = new Image();
        img.src = logoData.svgDataUrl;
        img.onload = () => {
          if (active) setLoadedLogoImg(img);
        };
      }
    } else if (customization.logoType === 'custom' && customization.customLogoUrl) {
      const img = new Image();
      img.src = customization.customLogoUrl;
      img.onload = () => {
        if (active) setLoadedLogoImg(img);
      };
    } else {
      setLoadedLogoImg(null);
    }
    return () => {
      active = false;
    };
  }, [customization.logoType, customization.presetIcon, customization.customLogoUrl]);

  // Re-render canvas whenever payload, customization, or logo changes
  useEffect(() => {
    if (canvasRef.current) {
      renderQRCodeToCanvas(canvasRef.current, payload, customization, loadedLogoImg);
    }
  }, [payload, customization, loadedLogoImg]);

  // Color Contrast Assessment
  const contrastInfo = checkColorContrast(
    customization.fgColor,
    customization.bgColor,
    customization.bgTransparent
  );

  // Trigger celebration confetti on download
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // fallback
    }
  };

  // Download PNG
  const handleDownloadPNG = () => {
    if (!canvasRef.current) return;
    setDownloading(true);
    triggerConfetti();

    setTimeout(() => {
      const dataUrl = canvasRef.current!.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `qrcode-${qrType}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      setDownloading(false);
    }, 150);
  };

  // Download SVG
  const handleDownloadSVG = async () => {
    try {
      const svgStr = await generateQRSVGString(payload, customization);
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `qrcode-${qrType}-${Date.now()}.svg`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
      triggerConfetti();
    } catch (e) {
      alert('Failed to generate SVG download');
    }
  };

  // Copy Image to Clipboard
  const handleCopyImage = async () => {
    if (!canvasRef.current) return;
    try {
      canvasRef.current.toBlob(async (blob) => {
        if (!blob) return;
        if (navigator.clipboard && navigator.clipboard.write) {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ]);
          setCopiedImage(true);
          setTimeout(() => setCopiedImage(false), 2000);
        } else {
          alert('Copy image is not supported by your browser.');
        }
      });
    } catch (e) {
      alert('Failed to copy image to clipboard.');
    }
  };

  // Copy Raw Text Payload
  const handleCopyTextPayload = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      alert('Could not copy text.');
    }
  };

  // Native Web Share API
  const handleShare = async () => {
    if (!canvasRef.current) return;
    try {
      canvasRef.current.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'qrcode.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: title || 'QR Code',
            text: 'Scan this QR code',
            files: [file],
          });
        } else if (navigator.share) {
          await navigator.share({
            title: title || 'QR Code',
            text: payload,
            url: /^https?:\/\//.test(payload) ? payload : undefined,
          });
        } else {
          handleCopyTextPayload();
        }
      });
    } catch (e) {
      // User cancelled share
    }
  };

  const handleSave = () => {
    onSaveToHistory();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg p-5 flex flex-col items-center justify-between space-y-5 sticky top-20">
      {/* Header Badge */}
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <QrCode className="w-4 h-4 text-indigo-500" /> Live Preview
        </div>

        {/* Contrast Badge */}
        <div
          title={contrastInfo.message}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            contrastInfo.rating === 'excellent' || contrastInfo.rating === 'good'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
              : contrastInfo.rating === 'warning'
              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300'
              : 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
          }`}
        >
          {contrastInfo.rating === 'warning' || contrastInfo.rating === 'critical' ? (
            <AlertTriangle className="w-3 h-3 shrink-0" />
          ) : (
            <CheckCircle2 className="w-3 h-3 shrink-0" />
          )}
          <span>{contrastInfo.ratio}:1</span>
        </div>
      </div>

      {/* Main Canvas Display Card */}
      <div className="relative group flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-inner w-full max-w-[280px] aspect-square">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain rounded-lg drop-shadow-md transition-transform duration-300 group-hover:scale-102"
        />
      </div>

      {/* Contrast Warning Banner if applicable */}
      {(contrastInfo.rating === 'warning' || contrastInfo.rating === 'critical') && (
        <div className="w-full p-2.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/80 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{contrastInfo.message}</span>
        </div>
      )}

      {/* Primary Download Buttons */}
      <div className="w-full grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleDownloadPNG}
          disabled={downloading}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium text-xs rounded-xl shadow-md transition-all shadow-indigo-500/20"
        >
          <Download className="w-4 h-4" />
          <span>Download PNG</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadSVG}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs rounded-xl border border-slate-200 dark:border-slate-700 transition-all"
        >
          <FileCode2 className="w-4 h-4 text-indigo-500" />
          <span>Download SVG</span>
        </button>
      </div>

      {/* Quick Action Utilities */}
      <div className="w-full pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-1 text-center">
        <button
          type="button"
          onClick={handleCopyImage}
          className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium"
          title="Copy QR Image to Clipboard"
        >
          {copiedImage ? (
            <Check className="w-4 h-4 text-emerald-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          <span>{copiedImage ? 'Copied!' : 'Copy Img'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium"
          title="Share QR Code"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>

        <button
          type="button"
          onClick={onOpenPrintModal}
          className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium"
          title="Printable Template Card"
        >
          <Printer className="w-4 h-4 text-indigo-500" />
          <span>Print</span>
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium"
          title="Save QR Code to local history"
        >
          {savedSuccess ? (
            <Check className="w-4 h-4 text-emerald-500" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-500" />
          )}
          <span>{savedSuccess ? 'Saved!' : 'Save'}</span>
        </button>
      </div>

      {/* Raw Payload Preview snippet */}
      <div className="w-full p-2.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/60 rounded-xl text-left">
        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-1">
          <span>QR Payload Data</span>
          <button
            type="button"
            onClick={handleCopyTextPayload}
            className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5"
          >
            {copiedText ? 'Copied' : 'Copy'}
          </button>
        </div>
        <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all line-clamp-2">
          {payload}
        </p>
      </div>
    </div>
  );
};
