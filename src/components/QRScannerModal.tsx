import React, { useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, Copy, Check, FileUp, QrCode, X, ExternalLink } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLoadScannedData?: (scannedText: string) => void;
}

export const QRScannerModal: React.FC<Props> = ({ isOpen, onClose, onLoadScannedData }) => {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [scanningCamera, setScanningCamera] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  if (!isOpen) return null;

  // Process uploaded image file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setScanResult(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          setScanResult(code.data);
        } else {
          setErrorMsg('No QR code could be detected in this image. Try another photo with clear lighting.');
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Start Web Camera Scanning
  const startCamera = async () => {
    setErrorMsg(null);
    setScanResult(null);
    setScanningCamera(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.play();
        requestAnimationFrame(tickScan);
      }
    } catch (err: any) {
      setScanningCamera(false);
      setErrorMsg('Camera access denied or unavailable: ' + (err.message || 'Error'));
    }
  };

  const stopCamera = () => {
    setScanningCamera(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const tickScan = () => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          setScanResult(code.data);
          stopCamera();
          return;
        }
      }
    }
    animationFrameRef.current = requestAnimationFrame(tickScan);
  };

  const handleCloseModal = () => {
    stopCamera();
    onClose();
  };

  const handleCopyResult = async () => {
    if (!scanResult) return;
    await navigator.clipboard.writeText(scanResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isUrl = scanResult && /^https?:\/\//i.test(scanResult);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-white text-sm">
            <QrCode className="w-5 h-5 text-indigo-500" />
            <span>Decode & Scan QR Code</span>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center p-4 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <FileUp className="w-6 h-6 text-indigo-500 mb-1.5" />
              <span>Upload Image File</span>
            </button>

            <button
              type="button"
              onClick={scanningCamera ? stopCamera : startCamera}
              className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all text-xs font-medium ${
                scanningCamera
                  ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-600'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Camera className="w-6 h-6 text-indigo-500 mb-1.5" />
              <span>{scanningCamera ? 'Stop Camera' : 'Scan with Camera'}</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Live Camera Feed */}
          {scanningCamera && (
            <div className="relative overflow-hidden rounded-xl bg-black aspect-video flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" />
              <div className="absolute inset-0 border-2 border-indigo-500/60 rounded-xl pointer-events-none animate-pulse"></div>
              <p className="absolute bottom-2 text-center text-xs text-white bg-black/60 px-3 py-1 rounded-full">
                Point camera at QR code
              </p>
            </div>
          )}

          {/* Error Message */}
          {errorMsg && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Scan Result Output */}
          {scanResult && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <span>Decoded QR Result:</span>
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300 hover:underline"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <p className="font-mono text-xs text-slate-800 dark:text-slate-100 break-all p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                {scanResult}
              </p>

              {isUrl && (
                <a
                  href={scanResult}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline pt-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open Link in New Tab
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
