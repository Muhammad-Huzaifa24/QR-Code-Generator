import QRCode from 'qrcode';
import { QRCustomization } from '../types';

export interface ContrastResult {
  ratio: number;
  rating: 'excellent' | 'good' | 'warning' | 'critical';
  message: string;
}

// Convert Hex to RGB
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map((char) => char + char).join('');
  }
  const num = parseInt(c, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

// Calculate relative luminance for WCAG contrast
function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((val) => {
    const s = val / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function checkColorContrast(fgColor: string, bgColor: string, isTransparent: boolean): ContrastResult {
  if (isTransparent) {
    return {
      ratio: 21,
      rating: 'good',
      message: 'Transparent background. Ensure placing QR over a high-contrast surface.',
    };
  }

  const fgRgb = hexToRgb(fgColor);
  const bgRgb = hexToRgb(bgColor);

  const l1 = getLuminance(fgRgb.r, fgRgb.g, fgRgb.b);
  const l2 = getLuminance(bgRgb.r, bgRgb.g, bgRgb.b);

  const maxL = Math.max(l1, l2);
  const minL = Math.min(l1, l2);
  const ratio = (maxL + 0.05) / (minL + 0.05);

  if (ratio >= 7) {
    return {
      ratio: Math.round(ratio * 10) / 10,
      rating: 'excellent',
      message: 'Excellent contrast! QR code will scan quickly on all devices.',
    };
  } else if (ratio >= 4.5) {
    return {
      ratio: Math.round(ratio * 10) / 10,
      rating: 'good',
      message: 'Good contrast. Fully scannable.',
    };
  } else if (ratio >= 2.5) {
    return {
      ratio: Math.round(ratio * 10) / 10,
      rating: 'warning',
      message: 'Low contrast! Scanner cameras might struggle in dim light.',
    };
  } else {
    return {
      ratio: Math.round(ratio * 10) / 10,
      rating: 'critical',
      message: 'Poor contrast! QR code may NOT be scannable.',
    };
  }
}

// Helper to check if module at (row, col) belongs to finder eye (7x7 in 3 corners)
function isFinderModule(row: number, col: number, size: number): boolean {
  if (row < 7 && col < 7) return true; // Top-left
  if (row < 7 && col >= size - 7) return true; // Top-right
  if (row >= size - 7 && col < 7) return true; // Bottom-left
  return false;
}

export async function renderQRCodeToCanvas(
  canvas: HTMLCanvasElement,
  payload: string,
  customization: QRCustomization,
  loadedLogoImg?: HTMLImageElement | null
): Promise<void> {
  const qrData = QRCode.create(payload || 'https://example.com', {
    errorCorrectionLevel: customization.logoType !== 'none' ? 'H' : customization.errorCorrectionLevel,
  });

  const modules = qrData.modules;
  const moduleCount = modules.size;
  const renderSize = customization.size || 500;
  
  canvas.width = renderSize;
  canvas.height = renderSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const marginModules = customization.margin ?? 2;
  const totalModules = moduleCount + marginModules * 2;
  const cellSize = renderSize / totalModules;
  const marginPx = marginModules * cellSize;

  // Clear canvas
  ctx.clearRect(0, 0, renderSize, renderSize);

  // Background
  if (!customization.bgTransparent) {
    ctx.fillStyle = customization.bgColor;
    ctx.fillRect(0, 0, renderSize, renderSize);
  }

  // Foreground fill style (solid or gradient)
  let fgFill: string | CanvasGradient = customization.fgColor;
  if (customization.useGradient && customization.gradientColor2) {
    const angleRad = (customization.gradientAngle || 45) * (Math.PI / 180);
    const x1 = renderSize / 2 - (Math.cos(angleRad) * renderSize) / 2;
    const y1 = renderSize / 2 - (Math.sin(angleRad) * renderSize) / 2;
    const x2 = renderSize / 2 + (Math.cos(angleRad) * renderSize) / 2;
    const y2 = renderSize / 2 + (Math.sin(angleRad) * renderSize) / 2;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, customization.fgColor);
    grad.addColorStop(1, customization.gradientColor2);
    fgFill = grad;
  }

  // Draw regular QR modules (excluding finder patterns if corner style is custom)
  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      const isDark = modules.get(row, col);
      if (!isDark) continue;

      if (isFinderModule(row, col, moduleCount) && customization.cornerStyle !== 'square') {
        // Skip drawing standard module here; drawn in custom finder section
        continue;
      }

      const x = marginPx + col * cellSize;
      const y = marginPx + row * cellSize;

      ctx.fillStyle = fgFill;

      if (customization.dotStyle === 'dots') {
        ctx.beginPath();
        ctx.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (customization.dotStyle === 'rounded') {
        const radius = cellSize * 0.35;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1, radius);
        } else {
          ctx.rect(x, y, cellSize, cellSize);
        }
        ctx.fill();
      } else if (customization.dotStyle === 'classy') {
        const radius = cellSize * 0.45;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          // Top-left and bottom-right rounded for classy effect
          ctx.roundRect(x, y, cellSize, cellSize, [radius, 0, radius, 0]);
        } else {
          ctx.rect(x, y, cellSize, cellSize);
        }
        ctx.fill();
      } else {
        // Square
        ctx.fillRect(x, y, cellSize + 0.3, cellSize + 0.3);
      }
    }
  }

  // Draw Finder Eyes (3 Corners) if custom style is selected
  if (customization.cornerStyle !== 'square') {
    const finderPositions = [
      { row: 0, col: 0 }, // Top-left
      { row: 0, col: moduleCount - 7 }, // Top-right
      { row: moduleCount - 7, col: 0 }, // Bottom-left
    ];

    const cornerColor = customization.cornerColor || fgFill;

    finderPositions.forEach(({ row, col }) => {
      const x = marginPx + col * cellSize;
      const y = marginPx + row * cellSize;
      const eyeWidth = 7 * cellSize;

      ctx.fillStyle = cornerColor;

      if (customization.cornerStyle === 'rounded') {
        // Outer box 7x7
        const outerRadius = cellSize * 1.8;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, eyeWidth, eyeWidth, outerRadius);
        } else {
          ctx.rect(x, y, eyeWidth, eyeWidth);
        }
        ctx.fill();

        // Inner cutout 5x5
        if (!customization.bgTransparent) {
          ctx.fillStyle = customization.bgColor;
        } else {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = '#000000';
        }
        const innerRadius = cellSize * 1.2;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x + cellSize, y + cellSize, 5 * cellSize, 5 * cellSize, innerRadius);
        } else {
          ctx.rect(x + cellSize, y + cellSize, 5 * cellSize, 5 * cellSize);
        }
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';

        // Inner dot 3x3
        ctx.fillStyle = cornerColor;
        const centerRadius = cellSize * 0.8;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, 3 * cellSize, centerRadius);
        } else {
          ctx.rect(x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, 3 * cellSize);
        }
        ctx.fill();
      } else if (customization.cornerStyle === 'circle') {
        // Circle outer
        const cx = x + eyeWidth / 2;
        const cy = y + eyeWidth / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, eyeWidth / 2, 0, Math.PI * 2);
        ctx.fill();

        // Inner cutout
        if (!customization.bgTransparent) {
          ctx.fillStyle = customization.bgColor;
        } else {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = '#000000';
        }
        ctx.beginPath();
        ctx.arc(cx, cy, (5 * cellSize) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';

        // Inner center dot
        ctx.fillStyle = cornerColor;
        ctx.beginPath();
        ctx.arc(cx, cy, (3 * cellSize) / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  // Draw Logo Overlay
  if (customization.logoType !== 'none' && loadedLogoImg && loadedLogoImg.complete) {
    const logoPercent = (customization.logoSize || 20) / 100;
    const logoDim = renderSize * logoPercent;
    const centerX = renderSize / 2;
    const centerY = renderSize / 2;
    const logoX = centerX - logoDim / 2;
    const logoY = centerY - logoDim / 2;

    // Background shield/cutout around logo to preserve QR scan
    if (customization.logoPadding) {
      const shieldDim = logoDim * 1.25;
      const shieldX = centerX - shieldDim / 2;
      const shieldY = centerY - shieldDim / 2;

      ctx.fillStyle = customization.bgTransparent ? '#FFFFFF' : customization.bgColor;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(shieldX, shieldY, shieldDim, shieldDim, shieldDim * 0.25);
      } else {
        ctx.arc(centerX, centerY, shieldDim / 2, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // Draw logo
    try {
      ctx.drawImage(loadedLogoImg, logoX, logoY, logoDim, logoDim);
    } catch (e) {
      console.warn('Failed to draw logo on canvas:', e);
    }
  }
}

// Generate SVG String
export async function generateQRSVGString(
  payload: string,
  customization: QRCustomization,
  presetSvgIcon?: string
): Promise<string> {
  const fgColor = customization.fgColor || '#000000';
  const bgColor = customization.bgTransparent ? 'none' : customization.bgColor || '#ffffff';

  const rawSvg = await QRCode.toString(payload || 'https://example.com', {
    type: 'svg',
    errorCorrectionLevel: customization.logoType !== 'none' ? 'H' : customization.errorCorrectionLevel,
    margin: customization.margin ?? 2,
    color: {
      dark: fgColor,
      light: customization.bgTransparent ? '#00000000' : bgColor,
    },
  });

  return rawSvg;
}
