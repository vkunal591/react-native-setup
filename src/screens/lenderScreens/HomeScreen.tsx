import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigationProp } from '@react-navigation/drawer'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Wrapper from '../../components/common/Wrapper'

type RootDrawerParamList = {
  // Add your drawer screens here, for example:
  Home: undefined;
  // Other screens...
};

const HomeScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<RootDrawerParamList>>()
  return (
    <Wrapper>
      <TouchableOpacity onPress={() => navigation.openDrawer()}  >
        <AntDesign name='menu-fold' size={28} />
      </TouchableOpacity>
      <View className='flex-1'>
        <Text className='m-auto text-2xl font-semibold font-raleway'>HomeScreen</Text>
      </View>

    </Wrapper>
  )
}

export default HomeScreen