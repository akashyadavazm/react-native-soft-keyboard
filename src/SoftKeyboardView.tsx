import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
  type ColorValue,
  type ViewProps,
} from 'react-native';
import {
  resolveSoftKeyboardFontStyle,
  resolveSoftKeyboardPalette,
} from './theme';

export type SoftKeyboardViewProps = ViewProps & {
  visible?: boolean;
  color?: ColorValue;
  isDark?: boolean;
  useSystemFont?: boolean;
  customFontFamily?: string;
  label?: string;
  onKeyPress?: (key: string) => void;
  onBackspace?: () => void;
};

const KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];

export function SoftKeyboardView({
  visible = true,
  color,
  isDark,
  useSystemFont = true,
  customFontFamily = 'monospace',
  label = 'Soft Keyboard',
  onKeyPress,
  onBackspace,
  style,
  children,
  ...rest
}: SoftKeyboardViewProps) {
  const { width, height } = useWindowDimensions();
  const systemIsDark = useColorScheme() === 'dark';

  if (!visible) {
    return null;
  }

  const keyboardWidth = Math.min(width * 0.94, 640);
  const keyboardMinHeight = Math.max(height * 0.22, 160);
  const fontSize = Math.max(14, Math.min(Math.round(width * 0.04), 22));

  const palette = resolveSoftKeyboardPalette(isDark, systemIsDark, color);
  const fontStyle = resolveSoftKeyboardFontStyle({
    useSystemFont,
    customFontFamily,
    textColor: palette.text,
    fontSize,
  });

  return (
    <View
      {...rest}
      style={[
        styles.container,
        {
          width: keyboardWidth,
          minHeight: keyboardMinHeight,
          backgroundColor: palette.background,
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
            paddingVertical: Math.max(6, Math.round(height * 0.01)),
          },
        ]}
      >
        <Text style={fontStyle}>{label}</Text>
      </View>

      <View style={styles.row}>
        {KEYS.map((key) => (
          <Pressable
            key={key}
            onPress={() => onKeyPress?.(key)}
            style={({ pressed }) => [
              styles.key,
              {
                backgroundColor: palette.keyBg,
                borderColor: palette.border,
                opacity: pressed ? 0.65 : 1,
              },
            ]}
          >
            <Text style={fontStyle}>{key}</Text>
          </Pressable>
        ))}
        <Pressable
          onPress={onBackspace}
          style={({ pressed }) => [
            styles.key,
            styles.backspaceKey,
            {
              backgroundColor: palette.keyBg,
              borderColor: palette.border,
              opacity: pressed ? 0.65 : 1,
            },
          ]}
        >
          <Text style={fontStyle}>⌫</Text>
        </Pressable>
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
    alignSelf: 'center',
    gap: 12,
  },
  keyPreview: {
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
  },
  key: {
    minWidth: 32,
    height: 42,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  backspaceKey: {
    minWidth: 44,
  },
});
