import React, { useEffect } from 'react';
import { Text, View, Image } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ImagePath } from '../../constants/ImagePath';
import { CsText } from '../../components/common/CsText';
import { useIsFocused } from '@react-navigation/core';

const SplashScreen = ({ navigation }: any) => {
    const isFocused = useIsFocused()
    // Shared values for X positions
    const logoTranslateX = useSharedValue(-200);
    const nameTranslateX = useSharedValue(200);

    useEffect(() => {
        // Animate both to center
        logoTranslateX.value = withTiming(0, {
            duration: 1000,
            easing: Easing.out(Easing.exp),
        });

        nameTranslateX.value = withTiming(0, {
            duration: 1000,
            easing: Easing.out(Easing.exp),
        });
    }, []);

    const logoStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: logoTranslateX.value }],
    }));

    const nameStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: nameTranslateX.value }],
    }));

    useEffect(() => {
        setTimeout(() => {
            navigation.replace('LoginScreen')
        }, 2000);


    }, [isFocused])


    return (
        <SafeAreaView className="flex-1 bg-primary items-center justify-center relative">
            <View className='absolute -top-3 -right-3 rotate-[45deg]  bg-white rounded-full w-32 h-[14%] shadow-xl shadow-black'
                style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.3,
                    shadowRadius: 6,
                    elevation: 10, // Android
                }}
            >
                <View className='w-16 h-16 bg-primary rounded-full m-12'>

                    <Image
                        source={ImagePath.logosecondary}
                        // style={{ width: 45, height: 45, resizeMode: 'contain' }}
                        className='w-8 h-8 m-4 rotate-[-45deg]'
                    />
                </View>
            </View>
            <View className="flex-row items-center">
                <Animated.View style={logoStyle}>
                    {/* Replace with your logo */}
                    <Image
                        source={ImagePath.logosecondary} // Make sure to use your logo path
                        style={{ width: 45, height: 45, resizeMode: 'contain' }}
                        className='-mb-2'
                    />
                </Animated.View>

                <Animated.View style={nameStyle}>
                    <Text className="text-3xl font-[Raleway] text-white font-bold ml-2">BOOK ME LOAN</Text>
                    <Text className="text-xs tracking-[0.35em] -m-1 uppercase text-white font-bold ml-2">BY bHARDWAJ finserv</Text>
                </Animated.View>
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;


