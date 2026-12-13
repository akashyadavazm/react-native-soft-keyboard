import { type ComponentRef, useRef, useState } from 'react';
import {
  Keyboard,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  KeyboardAwareContainer,
  type KeyboardAwareContainerRef,
} from 'react-native-soft-keyboard';

function KeyboardTestScreen() {
  const containerRef = useRef<KeyboardAwareContainerRef>(null);
  const notesInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const addressInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  const [standardModalOpen, setStandardModalOpen] = useState(false);
  const [sheetModalOpen, setSheetModalOpen] = useState(false);
  const [modalValue, setModalValue] = useState('');

  return (
    <KeyboardAwareContainer
      ref={containerRef}
      style={styles.screen}
      contentContainerStyle={styles.screenContent}
      onKeyboardVisibilityChange={(visible) => setKeyboardOpen(visible)}
      footer={
        <View style={styles.stickyFooter}>
          <Pressable
            onPress={() => Keyboard.dismiss()}
            style={styles.secondaryButton}
          >
            <Text style={styles.buttonText}>
              {keyboardOpen ? 'Dismiss' : 'Closed'}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              Keyboard.dismiss();
            }}
            style={styles.primaryButton}
          >
            <Text style={styles.buttonText}>Save Form</Text>
          </Pressable>
        </View>
      }
    >
      <Text style={styles.heading}>KeyboardAwareContainer Demo</Text>
      <Text style={styles.subtext}>
        Sticky footer stays pinned above the system keyboard while fields scroll
        into view.
      </Text>

      <View style={styles.row}>
        <Pressable
          onPress={() => setStandardModalOpen(true)}
          style={styles.outlineButton}
        >
          <Text style={styles.outlineButtonText}>Edge-to-Edge Modal</Text>
        </Pressable>

        <Pressable
          onPress={() => setSheetModalOpen(true)}
          style={styles.outlineButton}
        >
          <Text style={styles.outlineButtonText}>PageSheet Modal</Text>
        </Pressable>
      </View>

      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Full Name"
        placeholderTextColor="#6B7280"
        style={styles.input}
      />

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email Address"
        placeholderTextColor="#6B7280"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        ref={addressInputRef}
        value={address}
        onChangeText={setAddress}
        placeholder="Street Address (auto-scrolls on focus)"
        placeholderTextColor="#6B7280"
        onFocus={() => containerRef.current?.scrollToInput(addressInputRef)}
        style={styles.input}
      />

      <TextInput
        ref={notesInputRef}
        value={notes}
        onChangeText={setNotes}
        placeholder="Additional Notes (near bottom)"
        placeholderTextColor="#6B7280"
        multiline
        onFocus={() => containerRef.current?.scrollToInput(notesInputRef)}
        style={[styles.input, styles.multilineInput]}
      />

      {/* Edge-to-Edge / Translucent Bars Modal */}
      <Modal
        visible={standardModalOpen}
        animationType="slide"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={() => setStandardModalOpen(false)}
      >
        <KeyboardAwareContainer
          style={styles.modalRoot}
          contentContainerStyle={styles.modalContent}
          footer={
            <View style={styles.stickyFooter}>
              <Pressable
                onPress={() => {
                  Keyboard.dismiss();
                  setStandardModalOpen(false);
                }}
                style={styles.secondaryButton}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  Keyboard.dismiss();
                  setStandardModalOpen(false);
                }}
                style={styles.primaryButton}
              >
                <Text style={styles.buttonText}>Confirm</Text>
              </Pressable>
            </View>
          }
        >
          <Text style={styles.heading}>Edge-to-Edge Modal</Text>
          <Text style={styles.subtext}>
            Tests statusBarTranslucent and navigationBarTranslucent on Android
            15/16 alongside safe-area insets.
          </Text>
          <TextInput
            value={modalValue}
            onChangeText={setModalValue}
            placeholder="Enter modal text..."
            placeholderTextColor="#6B7280"
            style={styles.input}
          />
        </KeyboardAwareContainer>
      </Modal>

      {/* PageSheet Modal Variant */}
      <Modal
        visible={sheetModalOpen}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSheetModalOpen(false)}
      >
        <KeyboardAwareContainer
          style={styles.modalRoot}
          contentContainerStyle={styles.modalContent}
          applyTopInset={Platform.OS !== 'ios'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 16 : 0}
          footer={
            <View style={styles.stickyFooter}>
              <Pressable
                onPress={() => {
                  Keyboard.dismiss();
                  setSheetModalOpen(false);
                }}
                style={styles.primaryButton}
              >
                <Text style={styles.buttonText}>Done</Text>
              </Pressable>
            </View>
          }
        >
          <Text style={styles.heading}>PageSheet Modal</Text>
          <Text style={styles.subtext}>
            Uses applyTopInset=&#123;false&#125; on iOS pageSheet so top padding
            is not doubled.
          </Text>
          <TextInput
            value={modalValue}
            onChangeText={setModalValue}
            placeholder="Type inside pageSheet..."
            placeholderTextColor="#6B7280"
            style={styles.input}
          />
        </KeyboardAwareContainer>
      </Modal>
    </KeyboardAwareContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider style={styles.root}>
      <KeyboardTestScreen />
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
  },
  screenContent: {
    padding: 20,
    gap: 14,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subtext: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#111827',
  },
  multilineInput: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  stickyFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  secondaryButton: {
    backgroundColor: '#4B5563',
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
  },
  outlineButtonText: {
    color: '#1D4ED8',
    fontWeight: '600',
    fontSize: 13,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  modalRoot: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalContent: {
    padding: 20,
    gap: 16,
  },
});
