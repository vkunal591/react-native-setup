import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import { launchCamera } from 'react-native-image-picker';

const UploadDocumentsScreen = () => {
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [udyamFile, setUdyamFile] = useState(null);

  const handleFilePick = async (setFile) => {
    try {
      const res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
      });
      setFile(res);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled picker');
      } else {
        Alert.alert('Error', 'Failed to pick document');
        console.error(err);
      }
    }
  };

  const handleCamera = async (setFile) => {
    try {
      const result = await launchCamera({
        mediaType: 'photo',
        cameraType: 'back',
        saveToPhotos: true,
      });

      if (result.didCancel) {
        console.log('User cancelled camera');
      } else if (result.errorCode) {
        Alert.alert('Camera Error', result.errorMessage);
      } else {
        const photo = result.assets[0];
        setFile(photo);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to open camera');
      console.error(err);
    }
  };

  const renderFilePreview = (file) => {
    if (!file) return null;

    if (file.type?.includes('image')) {
      return (
        <Image
          source={{ uri: file.uri }}
          className="w-24 h-24 rounded-lg mt-2"
          resizeMode="cover"
        />
      );
    }

    return (
      <Text className="text-sm text-gray-600 mt-1">{file.name || 'Document Selected'}</Text>
    );
  };

  const UploadBlock = ({ label, file, setFile }) => (
    <View className="mb-6">
      <Text className="text-base font-semibold text-gray-800 mb-3">{label}</Text>
      <View className="flex-row space-x-3">
        <TouchableOpacity
          className="bg-primary px-4 py-3 rounded-lg"
          onPress={() => handleFilePick(setFile)}
        >
          <Text className="text-white font-medium text-sm">Choose File</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-gray-200 px-4 py-3 rounded-lg"
          onPress={() => handleCamera(setFile)}
        >
          <Text className="text-gray-800 font-medium text-sm">Take Photo</Text>
        </TouchableOpacity>
      </View>
      {renderFilePreview(file)}
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10 pb-20">
      <Text className="text-2xl font-bold text-center text-gray-800 mb-8">
        Upload Documents
      </Text>

      <UploadBlock label="Upload Aadhaar" file={aadhaarFile} setFile={setAadhaarFile} />
      <UploadBlock label="Upload PAN Card" file={panFile} setFile={setPanFile} />
      <UploadBlock label="Upload UDYAM Registration" file={udyamFile} setFile={setUdyamFile} />

      <TouchableOpacity
        className="bg-primary py-4 rounded-xl mt-6"
        onPress={() => {
          if (!aadhaarFile || !panFile || !udyamFile) {
            Alert.alert('Missing Files', 'Please upload all documents.');
            return;
          }

          // Submit logic here
          console.log('Ready to submit:', { aadhaarFile, panFile, udyamFile });
        }}
      >
        <Text className="text-white text-center font-semibold text-lg">Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default UploadDocumentsScreen;
