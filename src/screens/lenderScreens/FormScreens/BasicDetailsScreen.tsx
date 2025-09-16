import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
// import { Picker } from '@react-native-picker/picker';
import * as Yup from 'yup';
import axios from 'axios';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

const categories = ['Retail', 'Technology', 'Healthcare', 'Food & Beverage'];

const validationSchema = Yup.object().shape({
    legalName: Yup.string().required('Legal Name is required'),
    ownerName: Yup.string().required('Owner Name is required'),
    businessCategory: Yup.string().required('Business Category is required'),
    mobileNo: Yup.string()
        .required('Mobile Number is required')
        .matches(/^\d{10}$/, 'Mobile Number must be 10 digits'),
    emailAddress: Yup.string()
        .required('Email is required')
        .email('Email is invalid'),
});

const BasicDetailsScreen = () => {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            legalName: '',
            ownerName: '',
            businessCategory: '',
            mobileNo: '',
            emailAddress: '',
        },
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const onSubmit = async (data) => {
        try {
            const response = await axios.post('https://api.example.com/submit', data);
            console.log('Submitted:', response.data);
            setIsSubmitted(true);
        } catch (error) {
            console.error(error);
            // Handle error (e.g., show toast)
        }
    };

    const handleVerifyMobile = () => {
        // Implement mobile verification logic
        console.log('Verify mobile');
    };

    const handleVerifyEmail = () => {
        // Implement email verification logic
        console.log('Verify email');
    };

    return (
        <View className="flex-1 bg-primary">
            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Section */}
                <View className="bg-primary pt-12 pb-8 px-4">
                    <Text className="text-3xl font-bold text-white text-center mb-2">
                        Business Details
                    </Text>
                    <View className="flex-row items-center justify-center">
                        <View className="w-2 h-2 bg-white rounded-full mr-2" />
                        <View className="w-2 h-2 bg-white/50 rounded-full mr-2" />
                        <View className="w-2 h-2 bg-white/50 rounded-full" />
                    </View>
                </View>

                {/* Form Card */}
                <View className="bg-white bottom-0 rounded-t-3xl px-6 pt-8 pb-12 -mt-4">
                    {/* Personal Details Header */}
                    <View className="flex-row items-center mb-6">
                        <View className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-3">
                            <Text className="text-white text-sm font-semibold">P</Text>
                        </View>
                        <Text className="text-lg font-semibold text-gray-800">
                            Personal details
                        </Text>
                    </View>

                    {/* Legal Name Input */}
                    <View className="mb-6">
                        <Controller
                            control={control}
                            name="legalName"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    className="bg-gray-50 p-4 rounded-xl text-gray-800 placeholder-gray-500 border border-transparent focus:border-gray-300"
                                    placeholder="Legal Name"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    autoCapitalize="words"
                                />
                            )}
                        />
                        {errors.legalName && (
                            <Text className="text-red-500 text-sm mt-2">{errors.legalName.message}</Text>
                        )}
                    </View>

                    {/* Owner Name Input */}
                    <View className="mb-6">
                        <Controller
                            control={control}
                            name="ownerName"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    className="bg-gray-50 p-4 rounded-xl text-gray-800 placeholder-gray-500 border border-transparent focus:border-gray-300"
                                    placeholder="Owner Name"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    autoCapitalize="words"
                                />
                            )}
                        />
                        {errors.ownerName && (
                            <Text className="text-red-500 text-sm mt-2">{errors.ownerName.message}</Text>
                        )}
                    </View>

                    {/* Business Category Picker */}
                    <View className="mb-6">
                        {/* <Controller
              control={control}
              name="businessCategory"
              render={({ field: { onChange, value } }) => (
                <View className="bg-gray-50 rounded-xl border border-transparent focus-within:border-gray-300">
                  <Picker
                    selectedValue={value}
                    onValueChange={onChange}
                    style={{
                      height: 50,
                      color: '#374151',
                    }}
                    dropdownIconColor="#9CA3AF"
                  >
                    <Picker.Item label="Select Category" value="" color="#9CA3AF" />
                    {categories.map((cat) => (
                      <Picker.Item key={cat} label={cat} value={cat} />
                    ))}
                  </Picker>
                </View>
              )}
            /> */}
                        {errors.businessCategory && (
                            <Text className="text-red-500 text-sm mt-2">{errors.businessCategory.message}</Text>
                        )}
                    </View>

                    {/* Mobile Number with Verify Button */}
                    <View className="mb-6">
                        <View className="flex-row">
                            <Controller
                                control={control}
                                name="mobileNo"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <TextInput
                                        className="flex-1 bg-gray-50 p-4 rounded-l-xl text-gray-800 placeholder-gray-500 border-r-0 border border-transparent focus:border-gray-300"
                                        placeholder="Mobile no"
                                        keyboardType="phone-pad"
                                        onBlur={onBlur}
                                        onChangeText={onChange}
                                        value={value}
                                        maxLength={10}
                                    />
                                )}
                            />
                            <TouchableOpacity
                                onPress={handleVerifyMobile}
                                className="bg-gray-50 px-6 py-4 rounded-r-xl"
                            >
                                <Text className="text-primary font-medium text-sm">Verify</Text>
                            </TouchableOpacity>
                        </View>
                        {errors.mobileNo && (
                            <Text className="text-red-500 text-sm mt-2">{errors.mobileNo.message}</Text>
                        )}
                    </View>

                    {/* Email with Verify Button */}
                    <View className="mb-8">
                        <View className="flex-row">
                            <Controller
                                control={control}
                                name="emailAddress"
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <TextInput
                                        className="flex-1 bg-gray-50 p-4 rounded-l-xl text-gray-800 placeholder-gray-500 border-r-0 border border-transparent focus:border-gray-300"
                                        placeholder="Email address"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        onBlur={onBlur}
                                        onChangeText={onChange}
                                        value={value}
                                    />
                                )}
                            />
                            <TouchableOpacity
                                onPress={handleVerifyEmail}
                                className="bg-gray-50 px-6 py-4 rounded-r-xl"
                            >
                                <Text className="text-primary font-medium text-sm">Verify</Text>
                            </TouchableOpacity>
                        </View>
                        {errors.emailAddress && (
                            <Text className="text-red-500 text-sm mt-2">{errors.emailAddress.message}</Text>
                        )}
                    </View>

                    {/* Continue Button */}
                    <TouchableOpacity
                        onPress={handleSubmit(onSubmit)}
                        className="bg-primary py-4 rounded-xl mb-4"
                        activeOpacity={0.8}
                    >
                        <Text className="text-white font-semibold text-center text-lg">
                            Continue
                        </Text>
                    </TouchableOpacity>

                </View>
            </ScrollView>
        </View>
    );
};

export default BasicDetailsScreen;