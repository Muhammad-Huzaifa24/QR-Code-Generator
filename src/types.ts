export type QRType =
  | 'url'
  | 'text'
  | 'wifi'
  | 'phone'
  | 'email'
  | 'location'
  | 'vcard'
  | 'event';

export type DotStyle = 'square' | 'dots' | 'rounded' | 'classy';
export type CornerEyeStyle = 'square' | 'rounded' | 'circle';

export interface QRCustomization {
  fgColor: string;
  bgColor: string;
  bgTransparent: boolean;
  useGradient: boolean;
  gradientColor2: string;
  gradientAngle: number;
  dotStyle: DotStyle;
  cornerStyle: CornerEyeStyle;
  cornerColor?: string;
  
  // Logo & Icon overlay
  logoType: 'none' | 'preset' | 'custom';
  presetIcon: string; // e.g. 'whatsapp', 'wifi', 'globe', 'email', 'map-pin', 'user', 'calendar', 'github', 'instagram', 'linkedin'
  customLogoUrl: string; // Base64 or object URL
  logoSize: number; // Percentage 12 to 28%
  logoPadding: boolean; // Add clean background cutout behind logo
  
  // Options
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  margin: number; // Module quiet zone
  size: number; // Base resolution in pixels (e.g. 500)
}

export interface UrlData {
  url: string;
  addUtm: boolean;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export interface TextData {
  text: string;
}

export interface WifiData {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface PhoneData {
  mode: 'phone' | 'whatsapp';
  countryCode: string;
  phoneNumber: string;
  message: string; // WhatsApp prefilled message
}

export interface EmailData {
  email: string;
  subject: string;
  body: string;
}

export interface LocationData {
  mode: 'search' | 'coordinates';
  address: string;
  latitude: string;
  longitude: string;
}

export interface VCardData {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phoneMobile: string;
  phoneWork: string;
  email: string;
  website: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  note: string;
}

export interface EventData {
  title: string;
  location: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  description: string;
  organizer: string;
}

export type QRFormDataMap = {
  url: UrlData;
  text: TextData;
  wifi: WifiData;
  phone: PhoneData;
  email: EmailData;
  location: LocationData;
  vcard: VCardData;
  event: EventData;
};

export interface SavedQRCode {
  id: string;
  createdAt: number;
  title: string;
  type: QRType;
  payload: string;
  customization: QRCustomization;
  formData: any;
}
