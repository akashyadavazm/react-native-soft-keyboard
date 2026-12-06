import { Platform, type ColorValue, type TextStyle } from 'react-native';

export interface SoftKeyboardTheme {
  background: string;
  keyBg: string;
  text: string;
  border: string;
}

export const LIGHT_THEME: SoftKeyboardTheme = {
  background: '#F2F4F7',
  keyBg: '#FFFFFF',
  text: '#111827',
  border: '#D1D5DB',
};

export const DARK_THEME: SoftKeyboardTheme = {
  background: '#111827',
  keyBg: '#1F2937',
  text: '#F9FAFB',
  border: '#374151',
};

export interface ResolveThemeOptions {
  isDark?: boolean;
  systemIsDark?: boolean;
  color?: ColorValue;
  useSystemFont?: boolean;
  customFontFamily?: string;
  fontSize: number;
}

export function resolveSoftKeyboardPalette(
  isDark: boolean | undefined,
  systemIsDark: boolean,
  color?: ColorValue
): SoftKeyboardTheme {
  const effectiveDark = isDark ?? systemIsDark;
  const base = effectiveDark ? DARK_THEME : LIGHT_THEME;

  return {
    ...base,
    background: color ? String(color) : base.background,
  };
}

export function resolveSoftKeyboardFontStyle({
  useSystemFont = true,
  customFontFamily = 'monospace',
  textColor,
  fontSize,
}: {
  useSystemFont?: boolean;
  customFontFamily?: string;
  textColor: string;
  fontSize: number;
}): TextStyle {
  return {
    fontFamily: useSystemFont
      ? Platform.select({
          ios: 'System',
          android: 'sans-serif',
          default: 'System',
        })
      : customFontFamily,
    color: textColor,
    fontSize,
    fontWeight: '600',
  };
}
