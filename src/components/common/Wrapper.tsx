import React, { ReactNode } from 'react';
import {
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  View,
} from 'react-native';

interface WrapperProps {
  children: ReactNode;
  className?: string; // For Tailwind/nativewind class styles
  scrollable?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  padding?: boolean;
  safeArea?: boolean;
  keyboardAvoiding?: boolean;
  contentContainerClassName?: string;
}

const Wrapper: React.FC<WrapperProps> = ({
  children,
  className = '',
  scrollable = true,
  refreshing = false,
  onRefresh,
  padding = true,
  safeArea = true,
  keyboardAvoiding = true,
  contentContainerClassName = '',
}) => {
  const paddingClass = padding ? 'p-4' : '';

  const content = scrollable ? (
    <ScrollView
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1 }}
      className={contentContainerClassName}
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${contentContainerClassName}`}>{children}</View>
  );

  const wrappedContent = keyboardAvoiding ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1"
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      {content}
    </KeyboardAvoidingView>
  ) : (
    content
  );

  const containerClass = `flex-1  ${paddingClass} ${className ?? "bg-white"}`;

  const rootView = safeArea ? (
    <SafeAreaView className={containerClass}>{wrappedContent}</SafeAreaView>
  ) : (
    <View className={containerClass}>{wrappedContent}</View>
  );

  return rootView;
};

export default Wrapper;
