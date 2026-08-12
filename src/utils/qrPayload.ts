import {
  EmailData,
  EventData,
  LocationData,
  PhoneData,
  QRFormDataMap,
  QRType,
  TextData,
  UrlData,
  VCardData,
  WifiData,
} from '../types';

export function escapeWifiString(str: string): string {
  return str.replace(/([\\;:,"])/g, '\\$1');
}

export function formatDateTimeToICal(dateStr: string, timeStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  const [hours, minutes] = (timeStr || '00:00').split(':');
  return `${year}${month}${day}T${hours}${minutes}00Z`;
}

export function generateQRPayload(type: QRType, data: QRFormDataMap[QRType]): string {
  switch (type) {
    case 'url': {
      const d = data as UrlData;
      let rawUrl = (d.url || '').trim();
      if (!rawUrl) return 'https://example.com';
      if (!/^https?:\/\//i.test(rawUrl)) {
        rawUrl = `https://${rawUrl}`;
      }
      if (d.addUtm && (d.utmSource || d.utmMedium || d.utmCampaign)) {
        try {
          const urlObj = new URL(rawUrl);
          if (d.utmSource) urlObj.searchParams.set('utm_source', d.utmSource);
          if (d.utmMedium) urlObj.searchParams.set('utm_medium', d.utmMedium);
          if (d.utmCampaign) urlObj.searchParams.set('utm_campaign', d.utmCampaign);
          return urlObj.toString();
        } catch {
          return rawUrl;
        }
      }
      return rawUrl;
    }

    case 'text': {
      const d = data as TextData;
      return d.text || 'Hello World';
    }

    case 'wifi': {
      const d = data as WifiData;
      const ssid = escapeWifiString(d.ssid || '');
      const pass = escapeWifiString(d.password || '');
      const enc = d.encryption || 'WPA';
      const hidden = d.hidden ? 'H:true;' : '';
      if (!ssid) return 'WIFI:S:MyWifiNetwork;T:WPA;P:password;;';
      return `WIFI:S:${ssid};T:${enc};P:${pass};${hidden};`;
    }

    case 'phone': {
      const d = data as PhoneData;
      const cleanNum = `${d.countryCode || ''}${d.phoneNumber || ''}`.replace(/[^\d+]/g, '');
      if (d.mode === 'whatsapp') {
        const msg = d.message ? `?text=${encodeURIComponent(d.message)}` : '';
        return `https://wa.me/${cleanNum.replace('+', '')}${msg}`;
      }
      return `tel:${cleanNum || '+1234567890'}`;
    }

    case 'email': {
      const d = data as EmailData;
      const params: string[] = [];
      if (d.subject) params.push(`subject=${encodeURIComponent(d.subject)}`);
      if (d.body) params.push(`body=${encodeURIComponent(d.body)}`);
      const query = params.length > 0 ? `?${params.join('&')}` : '';
      return `mailto:${d.email || 'contact@example.com'}${query}`;
    }

    case 'location': {
      const d = data as LocationData;
      if (d.mode === 'coordinates' && (d.latitude || d.longitude)) {
        const lat = d.latitude || '0';
        const lng = d.longitude || '0';
        return `https://maps.google.com/?q=${lat},${lng}`;
      }
      if (d.address) {
        return `https://maps.google.com/?q=${encodeURIComponent(d.address)}`;
      }
      return 'https://maps.google.com/';
    }

    case 'vcard': {
      const d = data as VCardData;
      const fn = `${d.firstName || ''} ${d.lastName || ''}`.trim() || 'John Doe';
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${d.lastName || ''};${d.firstName || ''};;;`,
        `FN:${fn}`,
      ];

      if (d.organization) lines.push(`ORG:${d.organization}`);
      if (d.title) lines.push(`TITLE:${d.title}`);
      if (d.phoneMobile) lines.push(`TEL;TYPE=CELL:${d.phoneMobile}`);
      if (d.phoneWork) lines.push(`TEL;TYPE=WORK:${d.phoneWork}`);
      if (d.email) lines.push(`EMAIL:${d.email}`);
      if (d.website) {
        let web = d.website.trim();
        if (!/^https?:\/\//i.test(web)) web = `https://${web}`;
        lines.push(`URL:${web}`);
      }
      if (d.street || d.city || d.state || d.zip || d.country) {
        lines.push(
          `ADR;TYPE=WORK:;;${d.street || ''};${d.city || ''};${d.state || ''};${d.zip || ''};${d.country || ''}`
        );
      }
      if (d.note) lines.push(`NOTE:${d.note}`);
      lines.push('END:VCARD');
      return lines.join('\n');
    }

    case 'event': {
      const d = data as EventData;
      const dtStart = formatDateTimeToICal(d.startDate, d.startTime);
      const dtEnd = formatDateTimeToICal(d.endDate, d.endTime);

      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//QR Code Generator//EN',
        'BEGIN:VEVENT',
        `SUMMARY:${d.title || 'New Event'}`,
      ];

      if (dtStart) lines.push(`DTSTART:${dtStart}`);
      if (dtEnd) lines.push(`DTEND:${dtEnd}`);
      if (d.location) lines.push(`LOCATION:${d.location}`);
      if (d.description) lines.push(`DESCRIPTION:${d.description}`);
      if (d.organizer) lines.push(`ORGANIZER:${d.organizer}`);

      lines.push('END:VEVENT');
      lines.push('END:VCALENDAR');
      return lines.join('\n');
    }

    default:
      return 'https://example.com';
  }
}
