import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SoftKeyboardView } from 'react-native-soft-keyboard';

function KeyboardDemoScreen() {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [text, setText] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(true);

  const handleOpenKeyboard = () => {
    inputRef.current?.focus();
    setKeyboardVisible(true);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>SoftKeyboard Demo</Text>

        <TextInput
          ref={inputRef}
          value={text}
          onChangeText={setText}
          placeholder="Tap here to trigger custom keyboard..."
          placeholderTextColor="#6B7280"
          showSoftInputOnFocus={false}
          onFocus={() => setKeyboardVisible(true)}
          style={styles.input}
        />

        <View style={styles.buttonRow}>
          <Pressable onPress={handleOpenKeyboard} style={styles.button}>
            <Text style={styles.buttonText}>Show Keyboard</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              inputRef.current?.blur();
              setKeyboardVisible(false);
            }}
            style={[styles.button, styles.secondaryButton]}
          >
            <Text style={styles.buttonText}>Hide Keyboard</Text>
          </Pressable>
        </View>
      </View>

      <SoftKeyboardView
        visible={keyboardVisible}
        onKeyPress={(char) => setText((prev) => prev + char)}
        onBackspace={() => setText((prev) => prev.slice(0, -1))}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider style={styles.root}>
      <KeyboardDemoScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    justifyContent: 'space-between',
  },
  content: {
    padding: 20,
    gap: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#111827',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  secondaryButton: {
    backgroundColor: '#4B5563',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
