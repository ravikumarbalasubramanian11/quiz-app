import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, BackHandler, ToastAndroid, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../types/navigation';
import { Colors } from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * HomeScreen
 *
 * Shows a welcome screen with:
 * - App logo
 * - A double-back-press exit handler (Android)
 * - A button to start the quiz
 */

export default function HomeScreen({ navigation }: Props) {
    const backPressCount = useRef(0);

    useEffect(() => {
        const backAction = () => {
            if (backPressCount.current === 0) {
                backPressCount.current += 1;

                ToastAndroid.show("Press back again to exit", ToastAndroid.SHORT);

                setTimeout(() => {
                    backPressCount.current = 0;
                }, 2000);

                return true;
            } else {
                BackHandler.exitApp();
                return true;
            }
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* 🔥 App Logo */}
                <Image
                    source={require('../assets/quiz_icon.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />

                <Text style={styles.welcomeText}>👋 Welcome!</Text>

                <Text style={styles.subText}>
                    Ready to test your knowledge?
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Quiz')}
                >
                    <Text style={styles.buttonText}>Start Quiz</Text>
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f5ff'
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f8f8f8ff',
    },

    logo: {
        width: 180,
        height: 180,
        marginBottom: 20,
    },

    welcomeText: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#222',
    },
    subText: {
        fontSize: 18,
        color: '#555',
        marginBottom: 40,
        textAlign: 'center',
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 60,
        borderRadius: 12,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
});