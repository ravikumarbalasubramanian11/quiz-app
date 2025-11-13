import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, BackHandler } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConfettiCannon from 'react-native-confetti-cannon';
import { RootStackParamList } from '../types/navigation';
import { Colors } from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

/**
 * ResultScreen
 *
 * This screen shows the user's final quiz results. It includes:
 * - Score and total questions
 * - High score loading and saving (AsyncStorage)
 * - Detecting new high scores or ties
 * - Average time and total time taken
 * - Confetti celebration for new records or ties
 * - Android back button redirecting to Home
 */

export default function ResultScreen({ route, navigation }: Props) {
    const { score, total, questionTimes = [] } = route.params;

    const [highScore, setHighScore] = useState(0);
    const [isNewRecord, setIsNewRecord] = useState(false);
    const [isTie, setIsTie] = useState(false);

    // Calculate avg time
    const totalTime = questionTimes.reduce((a, b) => a + b, 0);
    const avgTime = (totalTime / questionTimes.length || 0).toFixed(1);

    useEffect(() => {
        loadHighScore();
    }, []);

    const loadHighScore = async () => {
        try {
            const storedHighScore = await AsyncStorage.getItem('HIGH_SCORE');

            if (storedHighScore !== null) {
                const prev = Number(storedHighScore);

                setHighScore(prev);

                if (score > prev) {
                    // New high score
                    setIsNewRecord(true);
                    await AsyncStorage.setItem('HIGH_SCORE', String(score));
                }
                else if (score === prev) {
                    // Matched the high score
                    setIsTie(true);
                }
            } else {
                // First time user saves high score
                await AsyncStorage.setItem('HIGH_SCORE', String(score));
                setHighScore(score);
                setIsNewRecord(true);
            }
        } catch (error) {
            console.log("Error saving high score", error);
        }
    };

    // Android back button → Go home
    useEffect(() => {
        const backAction = () => {
            navigation.navigate('Home');
            return true;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );
        return () => backHandler.remove();
    }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.container}>
                <Text style={styles.title}>🎉 Quiz Completed!</Text>

                {/* NEW RECORD BADGE */}
                {isNewRecord && (
                    <View style={styles.achievementRow}>
                        <Text style={styles.achievementIcon}>🏆</Text>
                        <Text style={styles.achievementText}>New High Score!</Text>
                    </View>
                )}

                {isTie && !isNewRecord && (
                    <View style={styles.achievementRow}>
                        <Text style={styles.achievementIcon}>👏</Text>
                        <Text style={styles.achievementText}>You matched your high score!</Text>
                    </View>
                )}

                {/* SCORE CARD */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Your Performance</Text>

                    <View style={styles.row}>
                        <Text style={styles.label}>Score</Text>
                        <Text style={styles.value}>{score} / {total}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>High Score</Text>
                        <Text style={styles.value}>{highScore}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Avg Time / Question</Text>
                        <Text style={styles.value}>{avgTime}s</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Total Time</Text>
                        <Text style={styles.value}>{totalTime}s</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.buttonText}>Restart Quiz Now</Text>
                </TouchableOpacity>

                {/* Confetti only when new record */}
                {(isNewRecord || isTie) && (
                    <ConfettiCannon count={200} origin={{ x: -10, y: 0 }} fadeOut />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: "center",
    },

    achievementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFD700',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginBottom: 15,
        maxWidth: '90%',
        alignSelf: 'center',

        // Makes layout stable even if text wraps
        minHeight: 45,
    },

    achievementIcon: {
        fontSize: 24,
        marginRight: 10,
    },
    achievementText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
        flexShrink: 1,   // ⭐ Prevents breaking alignment
        flexWrap: 'wrap',
    },
    card: {
        width: '90%',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        elevation: 5,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 15,
        color: '#333',
        textAlign: 'center',
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 8,
    },
    label: {
        fontSize: 16,
        color: "#555",
    },
    value: {
        fontSize: 16,
        fontWeight: "700",
        color: "#000",
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
    },
});
