import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    Image,
    ToastAndroid,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import OtpInput from '../../components/common/forms/OtpInput';
import { ImagePath } from '../../constants/ImagePath';
import { useNavigation } from '@react-navigation/native';
// import Icons from 'react-native-vector-icons/Ionicons'
const LoginScreen = () => {
    const [isEmailMode, setIsEmailMode] = useState(true);
    const [step, setStep] = useState<'input' | 'otp'>('input');
    const [value, setValue] = useState('');
    const [otp, setOtp] = useState('');
    const [resendTimer, setResendTimer] = useState(30);
    const [isResendDisabled, setIsResendDisabled] = useState(true);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [termsDisabled, setTermsDisabled] = useState(false); // disable checkbox after OTP sent

    const navigation: any = useNavigation();

    useEffect(() => {
        let timerInterval: NodeJS.Timeout;
        if (step === 'otp' && isResendDisabled) {
            timerInterval = setInterval(() => {
                setResendTimer(prev => {
                    if (prev <= 1) {
                        clearInterval(timerInterval);
                        setIsResendDisabled(false);
                        return 30;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => clearInterval(timerInterval);
    }, [step, isResendDisabled]);

    const handleSendOrVerify = () => {
        if (!termsAccepted) {
            ToastAndroid.show('Please accept the Terms and Conditions before proceeding.', ToastAndroid.SHORT);
            return;
        }
        if (step === 'input') {
            // Send OTP logic
            if (!value) {
                Alert.alert('Error', 'Please enter your email or phone number');
                return;
            }
            Alert.alert('OTP Sent', `OTP sent to ${value}`);
            setStep('otp');
            setIsResendDisabled(true);
            setResendTimer(30);
            setTermsDisabled(true); // disable checkbox once OTP sent
        } else {
            // Verify OTP logic
            console.log(otp)
            if (otp.length < 4) {
                Alert.alert('Invalid OTP', 'Please enter a valid 4-digit OTP');
                return;
            }
            Alert.alert('Success', 'Logged in!');
            navigation.replace('HomeScreen');
            setTermsAccepted(false);
            setTermsDisabled(false);
            setStep('input');
            setValue('');
            setOtp('');
        }
    };


    const handleVerify = () => {
        if (otp.length < 4) {
            Alert.alert('Invalid OTP', 'Please enter a valid 4-digit OTP');
            return;
        }

        Alert.alert('Success', 'Logged in!');
        // navigation.navigate('Home');
    };

    const handleResend = () => {
        if (isResendDisabled) return;

        Alert.alert('Resending...', 'OTP has been resent');
        setIsResendDisabled(true);
        setResendTimer(30);
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-white"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // adjust based on your layout
        >
            <View className="h-full bg-primary">
                {/* Top Logos */}
                <Image
                    source={ImagePath.logosecondary}
                    style={{ width: 30, height: 30, resizeMode: 'contain' }}
                    className='my-10 mx-10'
                />
                <Image
                    source={ImagePath.titlebox}
                    className="absolute -top-56 w-full scale-95 h-full"
                    resizeMode="contain"
                />

                {/* Header content */}
                <View className="relative w-full h-52">
                    <Image
                        source={ImagePath.logo}
                        style={{ width: 40, height: 40, resizeMode: 'contain' }}
                        className='my-10 mx-4 absolute right-5 -top-3'
                    />
                    <Image
                        source={ImagePath.star}
                        style={{ width: 10, height: 10, resizeMode: 'contain' }}
                        className='my-10 mx-4 absolute right-5 -top-3'
                    />
                    <Image
                        source={ImagePath.star}
                        style={{ width: 10, height: 10, resizeMode: 'contain' }}
                        className='my-10 mx-4 absolute right-10 top-10 opacity-40'
                    />
                    <Image
                        source={ImagePath.star}
                        style={{ width: 10, height: 10, resizeMode: 'contain' }}
                        className='my-10 mx-4 absolute right-16 top-5'
                    />

                    <View className="flex-1 items-start justify-start px-8 py-4">
                        <Text className="text-primary text-xl font-semibold w-4/5">Money when you need it,</Text>
                        <Text className="text-primary text-xl font-semibold -mt-1 w-4/5">minus the paperwork</Text>

                        <Text className="text-gray-500 text-base mt-2 font-semibold w-2/3">
                            Your loan. Your terms.
                        </Text>
                        <Text className="text-gray-500 text-base -mt-1 font-semibold w-2/3">
                            Your way
                        </Text>
                    </View>
                </View>

                {/* Background Person & Slider */}
                <Image
                    source={ImagePath.person}
                    className='scale-110  absolute bottom-[40%] -right-8 w-2/3 h-64'
                    resizeMode='contain'
                />
                <Image
                    source={ImagePath.slidercard}
                    className='scale-110 absolute -bottom-80 right-0 w-full h-full'
                    resizeMode='contain'
                />

                {/* Form Section */}
                <View className='h-2/5 w-full mt-auto p-2 bg-whit'>
                    <View
                        className={`bg-gray-300 w-8 h-1.5 mx-auto -m-[10%] rounded-full `}
                    />
                    <View className='h-full mt-auto p-4'>
                        <TextInput
                            placeholder={isEmailMode ? 'Enter your email' : 'Enter your phone number'}
                            value={value}
                            onChangeText={setValue}
                            keyboardType={isEmailMode ? 'email-address' : 'phone-pad'}
                            placeholderTextColor={'#0FC99F80'}
                            className="w-full border border-primary-40 text-primary bg-primary/10 rounded-xl px-6 py-4 mb-2"
                        />
                        {/* Custom Checkbox */}
                        <TouchableOpacity
                            disabled={termsDisabled}
                            onPress={() => setTermsAccepted(prev => !prev)}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                            }}
                        >
                            <View
                                style={{
                                    height: 20,
                                    width: 20,
                                    borderRadius: 4,
                                    borderWidth: 2,
                                    borderColor: termsDisabled ? '#ccc' : '#0FC99F',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundColor: termsAccepted ? '#0FC99F' : 'transparent',
                                }}
                            >
                                {termsAccepted && (
                                    <Text className='text-xs' style={{ color: 'white', fontWeight: '400' }}>✓</Text>
                                )}
                            </View>
                            <Text
                                style={{
                                    marginLeft: 8,
                                    color: termsDisabled ? '#999' : 'gray',
                                    fontSize: 12,
                                }}
                            >
                                Terms & Conditions
                            </Text>
                            <TouchableOpacity className='ml-1'>
                                <Text className='text-primary text-sm font-semibold underline'>
                                    Read Now
                                </Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                        <View className='flex-row items-start justify-between gap-4'>
                            {step === 'otp' && (
                                <OtpInput
                                    numberOfDigits={4}
                                    onOtpComplete={(code) => setOtp(code)}
                                    onResend={handleResend}
                                    resendTime={resendTimer}
                                />
                            )}


                            <TouchableOpacity
                                onPress={handleSendOrVerify}
                                className="flex-1 mt-4 bg-primary p-4 rounded-xl"
                            >
                                <Text className="text-white text-center font-semibold">
                                    {step === 'input' ? 'Get OTP' : 'Verify'}
                                </Text>
                            </TouchableOpacity>

                        </View>


                        {step === 'otp' && (
                            <View className="mt-6 items-center">
                                <Text className="text-gray-500">
                                    {isResendDisabled
                                        ? `Resend OTP in ${resendTimer}s`
                                        : "Didn't receive the code?"}
                                </Text>

                                <TouchableOpacity
                                    disabled={isResendDisabled}
                                    onPress={handleResend}
                                    className={`mt-1 ${isResendDisabled ? 'opacity-50' : 'opacity-100'}`}
                                >
                                    <Text className="text-primary-100 font-medium">Resend OTP</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {/* Toggle between email and phone */}
                        <View className="mt-auto flex-row items-center justify-center gap-2 space-x-4 mb-4">
                            <Text>Login with</Text>
                            <TouchableOpacity onPress={() => { setIsEmailMode(!isEmailMode); setValue('') }}>
                                <Text className="text-primary underline font-semibold">
                                    {isEmailMode ? 'Phone' : 'Email'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;
