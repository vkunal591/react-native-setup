import React, { useRef, useState, useEffect } from 'react';
import { TextInput, View, Text, TouchableOpacity, Keyboard } from 'react-native';

type OtpInputProps = {
    numberOfDigits?: number;
    onResend?: () => void;
    onOtpComplete?: (otp: string) => void;
    resendTime?: number; // seconds
};

const OtpInput: React.FC<OtpInputProps> = ({
    numberOfDigits = 4,
    onResend,
    onOtpComplete,
    resendTime = 30,
}) => {
    const [otp, setOtp] = useState<string[]>(Array(numberOfDigits).fill(''));
    const [timer, setTimer] = useState(resendTime);
    const [isResendDisabled, setIsResendDisabled] = useState(true);
    const inputsRef = useRef<Array<TextInput | null>>([]);

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    useEffect(() => {
        if (timer === 0) {
            setIsResendDisabled(false);
            return;
        }
        const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        return () => clearInterval(interval);
    }, [timer]);

    const handleChange = (text: string, index: number) => {
        const chars = text.split('');

        // Handle full OTP paste
        if (chars.length > 1) {
            const filledOtp = Array(numberOfDigits).fill('');
            chars.slice(0, numberOfDigits).forEach((char, i) => {
                filledOtp[i] = char;
            });

            setOtp(filledOtp);

            const joined = filledOtp.join('');
            if (joined.length === numberOfDigits && !joined.includes('')) {
                onOtpComplete?.(joined);
                Keyboard.dismiss();
            }

            // Move focus to last input
            inputsRef.current[numberOfDigits - 1]?.focus();
            return;
        }

        // Handle single character input
        const newOtp = [...otp];
        newOtp[index] = text;
        console.log(newOtp)
        setOtp(newOtp);

        if (text && index < numberOfDigits - 1) {
            inputsRef.current[index + 1]?.focus();
        }

        const joined = newOtp.join('');
        console.log(joined, joined.length, joined.includes(''))
        if (newOtp.every(char => char !== '')) {
            const joined = newOtp.join('');
            onOtpComplete?.(joined);
            Keyboard.dismiss();
        }
    };



    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
            if (index > 0) {
                inputsRef.current[index - 1]?.focus();
            }
        }
    };

    const handleResend = () => {
        if (isResendDisabled) return;
        setOtp(Array(numberOfDigits).fill(''));
        setTimer(resendTime);
        setIsResendDisabled(true);
        onResend?.();
        inputsRef.current[0]?.focus();
    };

    return (
        <View className="items-center">
            <View className="flex-row justify-center gap-3 space-x-3 mt-4">
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={ref => (inputsRef.current[index] = ref)}
                        value={digit}
                        onChangeText={text => handleChange(text, index)}
                        onKeyPress={e => handleKeyPress(e, index)}
                        keyboardType="number-pad"
                        maxLength={1}
                        className={
                            `w-14 h-14 border border-primary-40 bg-primary/5 rounded-xl text-center text-lg font-normal 
                            ${digit ? 'border-primary-40' : ''}`
                        }
                        returnKeyType="done"
                        placeholder="•"
                        selectionColor="#000"
                    />
                ))}
            </View>

            <View className="mt-6 hidden">
                <Text className="text-gray-500">
                    {isResendDisabled
                        ? `Resend OTP in ${timer} s`
                        : 'Didn’t receive the code?'}
                </Text>

                <TouchableOpacity
                    disabled={isResendDisabled}
                    onPress={handleResend}
                    className={`'mt-1' ${isResendDisabled ? 'opacity-50' : 'opacity-100'}`}
                >
                    <Text className="text-blue-500 font-medium">
                        Resend OTP
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default OtpInput;
