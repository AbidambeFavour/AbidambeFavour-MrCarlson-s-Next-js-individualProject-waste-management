import { type ClassValue, clsx } from 'clsx';

// Combine class names utility
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Format currency
export function formatCurrency(amount: number, currency: string = 'XAF'): string {
  return new Intl.NumberFormat('en-CM', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format date
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-CM', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

// Format datetime
export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-CM', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

// Format relative time
export function formatRelativeTime(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  
  return formatDate(d);
}

// Calculate distance between two coordinates (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Generate random string
export function generateRandomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Format phone number
export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  // If starts with 237 (Cameroon code), keep it
  if (digits.startsWith('237')) {
    return `+${digits}`;
  }
  
  // If 9 digits, assume Cameroon number
  if (digits.length === 9) {
    return `+237${digits}`;
  }
  
  return phone;
}

// Validate phone number (Cameroon format)
export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 12 || (digits.length === 9 && /^[6-9]/.test(digits));
}

// Waste type labels
export const wasteTypeLabels: Record<string, string> = {
  GENERAL: 'General Waste',
  RECYCLABLE: 'Recyclable Waste',
  HAZARDOUS: 'Hazardous Waste',
  ORGANIC: 'Organic Waste',
};

// Request status labels
export const requestStatusLabels: Record<string, string> = {
  PENDING: 'Pending',
  ACCEPTED: 'Accepted',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

// Payment method labels
export const paymentMethodLabels: Record<string, string> = {
  MTN: 'MTN Mobile Money',
  ORANGE: 'Orange Money',
};

// Calculate price split
export function calculatePriceSplit(totalPrice: number): {
  adminShare: number;
  collectorShare: number;
} {
  const adminShare = Math.round(totalPrice * 0.6);
  const collectorShare = totalPrice - adminShare;
  return { adminShare, collectorShare };
}

// Pagination
export function paginate<T>(array: T[], page: number, limit: number): {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
} {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = array.slice(startIndex, endIndex);
  
  return {
    items,
    total: array.length,
    page,
    limit,
    totalPages: Math.ceil(array.length / limit),
  };
}
