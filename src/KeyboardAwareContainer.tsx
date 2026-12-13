import {
  type ComponentRef,
  forwardRef,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  findNodeHandle,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  type StyleProp,
  View,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type AndroidAvoidanceMode = 'height' | 'padding' | 'none';

export type KeyboardAwareContainerRef = {
  scrollView: ComponentRef<typeof ScrollView> | null;
  scrollToInput: (inputRef: RefObject<unknown>, extraOffset?: number) => void;
  scrollTo: (options: { x?: number; y?: number; animated?: boolean }) => void;
  scrollToEnd: (options?: { animated?: boolean }) => void;
};

export type KeyboardAwareContainerProps = {
  children: ReactNode;
  footer?: ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  footerContainerStyle?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
  androidAvoidanceMode?: AndroidAvoidanceMode;
  applyTopInset?: boolean;
  applyBottomInset?: boolean;
  extraScrollHeight?: number;
  scrollViewProps?: Omit<
    ScrollViewProps,
    'contentContainerStyle' | 'style' | 'children'
  >;
  onKeyboardVisibilityChange?: (
    visible: boolean,
    keyboardHeight: number
  ) => void;
};

export const KeyboardAwareContainer = forwardRef<
  KeyboardAwareContainerRef,
  KeyboardAwareContainerProps
>(function KeyboardAwareContainerInner(
  {
    children,
    footer,
    style,
    contentContainerStyle,
    footerContainerStyle,
    keyboardVerticalOffset = 0,
    androidAvoidanceMode = 'height',
    applyTopInset = true,
    applyBottomInset = true,
    extraScrollHeight = 24,
    scrollViewProps,
    onKeyboardVisibilityChange,
  },
  ref
) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (event) => {
      const height = event.endCoordinates?.height ?? 0;
      setKeyboardVisible(true);
      onKeyboardVisibilityChange?.(true, height);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardVisible(false);
      onKeyboardVisibilityChange?.(false, 0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [onKeyboardVisibilityChange]);

  const scrollToInput = useCallback(
    (inputRef: RefObject<unknown>, extraOffset = extraScrollHeight) => {
      const scrollNode = findNodeHandle(scrollRef.current);
      const inputNode = findNodeHandle(
        inputRef.current as Parameters<typeof findNodeHandle>[0]
      );

      if (!scrollNode || !inputNode || !scrollRef.current) {
        return;
      }

      const nativeInput = inputRef.current as {
        measureLayout?: (
          relativeToNativeNode: number,
          onSuccess: (x: number, y: number, w: number, h: number) => void,
          onFail: () => void
        ) => void;
      };

      nativeInput.measureLayout?.(
        scrollNode,
        (_x, y) => {
          scrollRef.current?.scrollTo({
            y: Math.max(0, y - extraOffset),
            animated: true,
          });
        },
        () => {}
      );
    },
    [extraScrollHeight]
  );

  useImperativeHandle(
    ref,
    () => ({
      scrollView: scrollRef.current,
      scrollToInput,
      scrollTo: (options) => scrollRef.current?.scrollTo(options),
      scrollToEnd: (options) => scrollRef.current?.scrollToEnd(options),
    }),
    [scrollToInput]
  );

  const topInset = applyTopInset ? insets.top : 0;
  const bottomInset = applyBottomInset && !keyboardVisible ? insets.bottom : 0;

  const behavior =
    Platform.OS === 'ios'
      ? 'padding'
      : androidAvoidanceMode === 'none'
        ? undefined
        : androidAvoidanceMode;

  return (
    <KeyboardAvoidingView
      style={[
        styles.flex,
        {
          paddingTop: topInset,
          paddingBottom: bottomInset,
        },
        style,
      ]}
      behavior={behavior}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      <ScrollView
        ref={scrollRef}
        style={styles.flex}
        contentContainerStyle={[styles.content, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        {...scrollViewProps}
      >
        {children}
      </ScrollView>

      {footer ? (
        <View style={[styles.footer, footerContainerStyle]}>{footer}</View>
      ) : null}
    </KeyboardAvoidingView>
  );
});

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  footer: {
    width: '100%',
  },
});
