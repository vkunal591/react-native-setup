import React from 'react';
import { View, Text, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

export default function LoaderScreen() {
  // Create a rotating animation value
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Infinite rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();
  }, [rotateAnim]);

  // Interpolate rotate value to degrees
  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View className="flex-1 justify-center items-center bg-primary">
      <Animated.View
        style={{
          width: 50,
          height: 50,
          borderWidth: 5,
          borderColor: 'white',
          borderTopColor: 'transparent',
          borderRadius: 25,
          transform: [{ rotate: rotation }],
        }}
      />
      <Text className="mt-4 text-white text-lg font-semibold">Loading...</Text>
    </View>
  );
}
