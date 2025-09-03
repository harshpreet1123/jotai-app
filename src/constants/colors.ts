export const colors = {
  // Primary colors  
  primary: '#6366F1',
  
  // Secondary colors
  secondary: '#10B981',
  
  // Neutral colors - warm greys
  white: '#FFFFFF',
  background: '#FAFBFC',
  surface: '#F8FAFC',
  surfaceElevated: '#FFFFFF',
  
  // Text colors
  textPrimary: '#1E293B', // Dark slate
  textSecondary: '#64748B', // Medium slate
  textTertiary: '#94A3B8', // Light slate
  textPlaceholder: '#CBD5E1',
  
  // Border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  borderFocus: '#6366F1',
  
  // Status colors - soft pastels
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  
  // Shadow colors
  shadow: 'rgba(15, 23, 42, 0.08)',
  shadowMedium: 'rgba(15, 23, 42, 0.12)',
  shadowStrong: 'rgba(15, 23, 42, 0.16)',
} as const;

export type ColorKey = keyof typeof colors;