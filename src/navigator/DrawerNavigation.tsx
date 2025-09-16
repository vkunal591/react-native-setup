import React, { use, useContext, useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { ImagePath } from '../constants/ImagePath';
import HomeScreen from '../screens/lenderScreens/HomeScreen';

const { width } = Dimensions.get('screen')

// Custom Drawer Content
function CustomDrawerContent(props: any) {

    const handleLogout = async () => {
        try {
            await AsyncStorage.multiRemove(['authToken', 'userData']);
            props.navigation.closeDrawer();
            props.navigation.navigate('LoginScreen'); // Assuming you have a LoginScreen
        } catch (error: any) {
            ToastAndroid.show(
                error.message || 'An error occurred during logout',
                2000
            );
        }
    };
    useEffect(() => {
        const fetchUserData = async () => {
            const userData = await AsyncStorage.getItem('user');
            // setUser(userData);
        };
        fetchUserData();
    }, []);
    return (
        <DrawerContentScrollView {...props}>
            {/* Profile Section */}
            <TouchableOpacity
                onPress={() => props.navigation.navigate('AccountScreen')}
                style={{ position: 'relative', zIndex: 5 }}
            // disabled={isLoading}
            >
                <View style={styles.profileContainer}>
                    <Image
                        source={ImagePath.star}
                        style={styles.profileImage}
                        defaultSource={ImagePath.star} // Add a default profile image in ImagePath
                    />
                    <View style={styles.profileTextContainer}>
                        <Text style={styles.profileName}>
                            {'Your Name'}
                        </Text>
                        <Text style={styles.profilePhone}>
                            {'Not provided'}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>

            <DrawerItemList {...props} />


            <DrawerItem
                label="About"
                onPress={() => props.navigation.navigate('AboutScreen')}
                icon={({ focused }) => (
                    <Image
                        source={ImagePath.star}
                        style={{
                            width: 20,
                            height: 20,
                            resizeMode: 'contain',
                            tintColor: focused ? 'indigo' : '#000000',
                        }}
                    />
                )}
                labelStyle={styles.drawerLabel}
            />
            <DrawerItem
                label="Customer Support"
                onPress={() => props.navigation.navigate('SupportScreen')}
                icon={({ focused }) => (
                    <Image
                        source={ImagePath.star}
                        style={{
                            width: 20,
                            height: 20,
                            resizeMode: 'contain',
                            tintColor: focused ? 'indigo' : '#000000',
                        }}
                    />
                )}
                labelStyle={styles.drawerLabel}
            />
            <DrawerItem
                label="Logout"
                onPress={handleLogout}
                icon={({ focused }) => (
                    <Image
                        source={ImagePath.star}
                        style={{
                            width: 20,
                            height: 20,
                            resizeMode: 'contain',
                            tintColor: '#FF0000',
                        }}
                    />
                )}
                labelStyle={[styles.drawerLabel, { color: '#FF0000' }]}
            />

            {/* Footer with Logo and Website */}
            <View style={styles.footerContainer}>
                <Image source={ImagePath.logo} style={{ width: 100, height: 50, resizeMode: 'contain' }} />
                <View style={{ width: 40, height: 1.5, marginTop: 15, marginBottom: 10, backgroundColor: 'indigo' }} />
                <Text style={styles.websiteText}>WWW.ALOCAB.CO.IN</Text>
            </View>
        </DrawerContentScrollView>
    );
}

// Drawer Navigator
const Drawer = createDrawerNavigator();

export default function DrawerNavigation() {
    const navigation: any = useNavigation()
    const [isLoading, setIsLoading] = useState(false)

    const logout = async () => {
        try {
            await AsyncStorage.clear;
            navigation.navigate('LoginScreen')
            ToastAndroid.show('Logged out successfully', ToastAndroid.SHORT);
        } catch (error: any) {
            ToastAndroid.show(
                error.message || 'An error occurred during logout',
                ToastAndroid.SHORT
            );
        }
    };

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={'indigo'} />
                <Text style={{ color: 'indigo', fontSize: 16 }}>Loading...</Text>
            </View>
        );
    }


    // if (!user) {
    //     return (
    //         <View style={styles.errorContainer}>
    //             <Text style={styles.errorText}>Unable to load user data</Text>
    //             <TouchableOpacity
    //                 onPress={() => logout()}
    //                 style={styles.logoutButton}
    //             >
    //                 <Text style={styles.logoutButtonText}>Try Logout</Text>
    //             </TouchableOpacity>
    //         </View>
    //     );
    // }

    return (
        <Drawer.Navigator
            initialRouteName="HomeScreen"
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: '#FFFFFF',
                    width: width * 0.65,
                    borderTopEndRadius: 0,
                    borderBottomEndRadius: 0,
                },
                drawerLabelStyle: {
                    fontSize: 12,
                    color: '#000000',
                },
                drawerActiveTintColor: 'indigo',
                drawerActiveBackgroundColor: '#E6F5EC',
                drawerInactiveTintColor: '#000000',
                drawerItemStyle: {
                    marginTop: 10,
                    padding: 0,
                },
            }}
        >
            <Drawer.Screen
                name="HomeScreen"
                component={HomeScreen}
                options={{
                    title: 'Home',
                    drawerIcon: ({ focused }) => (
                        <Image
                            source={ImagePath.star}
                            style={{
                                width: 20,
                                height: 20,
                                resizeMode: 'contain',
                                tintColor: focused ? 'indigo' : '#000000',
                            }}
                        />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}

// Styles
const styles = StyleSheet.create({
    profileContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 16,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    profileImage: {
        width: 60,
        height: 60,
        borderRadius: 35,
        marginRight: 16,
    },
    profileTextContainer: {
        flex: 1,
    },
    profileName: {
        fontSize: 16,
        lineHeight: 5,
        fontFamily: 'raleway',
        fontWeight: 'bold',
        color: '#000000',
    },
    profilePhone: {
        color: '#666666',
        marginVertical: 0,
        fontSize: 12,
        lineHeight: 3,
        fontFamily: 'raleway',
    },
    edit: {
        position: 'absolute',
        right: 0,
        top: 0,
        width: 18,
        height: 18,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratedText: {
        color: '#666666',
        marginRight: 5,
        fontSize: 12,
        lineHeight: 3,
        fontFamily: 'raleway',
    },
    drawerLabel: {
        fontSize: 12,
        lineHeight: 3,
        fontFamily: 'raleway',
        color: '#000000',
        fontWeight: '400',
    },
    footerContainer: {
        alignItems: 'center',
        marginTop: 20,
        paddingBottom: 20,
    },
    websiteText: {
        fontSize: 12,
        lineHeight: 3,
        fontFamily: 'raleway',
        color: 'indigo',
        marginTop: 4,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        fontSize: 16,
        color: '#FF0000',
        marginBottom: 20,
        textAlign: 'center',
    },
    logoutButton: {
        backgroundColor: 'indigo',
        padding: 10,
        borderRadius: 5,
    },
    logoutButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'raleway',
    },
});