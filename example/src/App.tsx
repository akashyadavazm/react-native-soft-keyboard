import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { SoftKeyboardView } from 'react-native-soft-keyboard';

export default function App() {
  const { width, height } = useWindowDimensions();

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: Math.max(12, Math.round(width * 0.04)),
          gap: Math.max(12, Math.round(height * 0.02)),
        },
      ]}
    >
      <SoftKeyboardView
        isDark={false}
        useSystemFont={true}
        label="Light + System Font"
      />

      <SoftKeyboardView
        isDark={true}
        useSystemFont={true}
        label="Dark + System Font"
      />

      <SoftKeyboardView
        isDark={true}
        useSystemFont={false}
        customFontFamily="monospace"
        label="Dark + Custom Font"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
