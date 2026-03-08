import {
    SafeAreaView,
    Text,
    View,
    Keyboard,
    Pressable,
    TouchableWithoutFeedback,
    ScrollView,
    Alert,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import Loginimg from '../../assets/Login/loginimg.svg';
import styles from './LoginStyle';
import { TextInput } from 'react-native-paper';
import React, { useState, useEffect } from 'react';
import Separator from '../../assets/Login/separator.svg';
import Googleicon from '../../assets/Login/google.svg';
import Tickicon from '../../assets/Login/tick.svg';
import Tickbox from '../../assets/Login/tickbox.svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// Configure your backend URL
const API_URL = 'http://10.145.44.73:5000/api';

const Login = ({ navigation }) => {
    const [checked, setChecked] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Configure Google Sign-In
        GoogleSignin.configure({
            webClientId: '741918840525-aa3io6d0tben619kaujnoq4ddtuukhn9.apps.googleusercontent.com',
            offlineAccess: true,
            forceCodeForRefreshToken: true,
        });
    }, []);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password');
            return;
        }

        if (!checked) {
            Alert.alert('Error', 'Please agree to the Privacy Policy');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email: email.trim(),
                password: password,
            });

            if (response.data.success) {
                await AsyncStorage.setItem('userToken', response.data.token);
                await AsyncStorage.setItem('userData', JSON.stringify(response.data.user));

                const role = response.data.user.role;
                
                switch(role) {
                    case 'admin':
                        navigation.replace('AdminDashboard');
                        break;
                    case 'student':
                        navigation.replace('StudentDashboard');
                        break;
                    case 'staff':
                        navigation.replace('StaffDashboard');
                        break;
                    case 'parent':
                        navigation.replace('ParentDashboard');
                        break;
                    default:
                        Alert.alert('Error', 'Invalid user role');
                }
            }
        } catch (error) {
            console.error('Login error:', error);
            
            if (error.response) {
                Alert.alert('Login Failed', error.response.data.message || 'Invalid credentials');
            } else if (error.request) {
                Alert.alert('Network Error', 'Cannot connect to server. Please check your internet connection.');
            } else {
                Alert.alert('Error', 'An unexpected error occurred. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        if (!checked) {
            Alert.alert('Error', 'Please agree to the Privacy Policy');
            return;
        }

        setLoading(true);

        try {
            // Check if device supports Google Play services
            await GoogleSignin.hasPlayServices();
            
            // Sign in with Google
            const userInfo = await GoogleSignin.signIn();
            
            // Get ID token
            const tokens = await GoogleSignin.getTokens();
            
            console.log('Google Sign-In successful:', userInfo.user);

            // Send token to backend for verification
            const response = await axios.post(`${API_URL}/auth/google-login`, {
                idToken: tokens.idToken,
                user: {
                    email: userInfo.user.email,
                    name: userInfo.user.name,
                    photo: userInfo.user.photo,
                    id: userInfo.user.id,
                }
            });

            if (response.data.success) {
                // Store token and user data
                await AsyncStorage.setItem('userToken', response.data.token);
                await AsyncStorage.setItem('userData', JSON.stringify(response.data.user));

                // Navigate based on user role
                const role = response.data.user.role;
                
                switch(role) {
                    case 'admin':
                        navigation.replace('AdminDashboard');
                        break;
                    case 'student':
                        navigation.replace('StudentDashboard');
                        break;
                    case 'staff':
                        navigation.replace('StaffDashboard');
                        break;
                    case 'parent':
                        navigation.replace('ParentDashboard');
                        break;
                    default:
                        Alert.alert('Error', 'Invalid user role');
                }
            }
        } catch (error) {
            console.error('Google Sign-In error:', error);
            
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                Alert.alert('Cancelled', 'Sign-in was cancelled');
            } else if (error.code === statusCodes.IN_PROGRESS) {
                Alert.alert('In Progress', 'Sign-in is already in progress');
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                Alert.alert('Error', 'Google Play Services not available');
            } else if (error.response) {
                Alert.alert('Login Failed', error.response.data.message || 'Google login failed');
            } else {
                Alert.alert('Error', 'An unexpected error occurred during Google sign-in');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                    <View>
                        <Text style={styles.hi}>Hi !</Text>
                        <Text style={styles.sectoptext}>Login to continue</Text>
                        <Loginimg height={267} width={290} style={styles.logimg} />

                        <View style={styles.inputcontainer}>
                            <TextInput
                                style={styles.input}
                                label="Email"
                                mode="outlined"
                                activeOutlineColor="#2842C4"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                editable={!loading}
                            />
                            <TextInput
                                style={styles.input}
                                label="Password"
                                mode="outlined"
                                activeOutlineColor="#2842C4"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                                autoCapitalize="none"
                                editable={!loading}
                            />
                        </View>

                        <Pressable 
                            style={styles.checkboxContainer} 
                            onPress={() => setChecked(!checked)}
                            disabled={loading}
                        >
                            {checked ? <Tickicon height={18} width={18} /> : <Tickbox height={18} width={18} />}
                            <Text style={styles.checkboxText}>I agree with the Privacy Policy</Text>
                        </Pressable>

                        <TouchableOpacity 
                            style={[styles.pressablebtn, loading && { opacity: 0.6 }]} 
                            onPress={handleLogin}
                            disabled={loading}
                        >
                            <View style={styles.btn}>
                                {loading ? (
                                    <ActivityIndicator color="#FFFFFF" />
                                ) : (
                                    <Text style={styles.btntext}>LOGIN</Text>
                                )}
                            </View>
                        </TouchableOpacity>

                        <View style={styles.separator}>
                            <Separator />
                        </View>
                        <Text style={styles.googletext}>Login with Google</Text>

                        <Pressable 
                            style={styles.googleauthcontainer}
                            onPress={handleGoogleLogin}
                            disabled={loading}
                        >
                            <Googleicon height={18} width={18} style={styles.googleicon} />
                            <Text style={styles.googleauthtext}>Continue with Google</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

export default Login;