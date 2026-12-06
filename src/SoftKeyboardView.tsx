import {
  View,
  Text,
  Platform,
  StyleSheet,
  useWindowDimensions,
  type ColorValue,
  type ViewProps,
  type TextStyle,
} from 'react-native';

export type SoftKeyboardViewProps = ViewProps & {
  color?: ColorValue;
  isDark?: boolean;
  useSystemFont?: boolean;
  customFontFamily?: string;
  label?: string;
};

const LIGHT_THEME = {
  background: '#F2F4F7',
  keyBg: '#FFFFFF',
  text: '#111827',
  border: '#D1D5DB',
};

const DARK_THEME = {
  background: '#111827',
  keyBg: '#1F2937',
  text: '#F9FAFB',
  border: '#374151',
};

export function SoftKeyboardView({
  color,
  isDark = false,
  useSystemFont = true,
  customFontFamily = 'monospace',
  label = 'Soft Keyboard',
  style,
  children,
  ...rest
}: SoftKeyboardViewProps) {
  const { width, height } = useWindowDimensions();
  const palette = isDark ? DARK_THEME : LIGHT_THEME;

  // Responsive dimensions derived from current window width & height
  const keyboardWidth = Math.min(width * 0.94, 640);
  const keyboardMinHeight = Math.max(height * 0.22, 160);
  const fontSize = Math.max(14, Math.min(Math.round(width * 0.04), 22));

  const fontStyle: TextStyle = {
    fontFamily: useSystemFont
      ? Platform.select({
          ios: 'System',
          android: 'sans-serif',
          default: 'System',
        })
      : customFontFamily,
    color: palette.text,
    fontSize,
  };

  return (
    <View
      {...rest}
      style={[
        styles.container,
        {
          width: keyboardWidth,
          minHeight: keyboardMinHeight,
          backgroundColor: color ?? palette.background,
          borderColor: palette.border,
          padding: Math.max(10, Math.round(width * 0.03)),
        },
        style,
      ]}
    >
      <View
        style={[
          styles.keyPreview,
          {
            backgroundColor: palette.keyBg,
            borderColor: palette.border,
            paddingHorizontal: Math.max(12, Math.round(width * 0.04)),
            paddingVertical: Math.max(8, Math.round(height * 0.015)),
          },
        ]}
      >
        <Text style={fontStyle}>{label}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyPreview: {
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
