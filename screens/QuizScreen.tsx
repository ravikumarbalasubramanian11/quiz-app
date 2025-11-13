import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, BackHandler, } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConfettiCannon from 'react-native-confetti-cannon';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer } from 'expo-audio';

import { questions as originalQuestions } from '../data/questions';
import QuestionProgress from '../components/QuestionProgress';
import { RootStackParamList } from '../types/navigation';
import QuestionTimer from '../components/QuestionTimer';
import { shuffleArray } from "../utils/shuffle";
import { Colors } from '../constants/colors';

const correctSound = require('../assets/sounds/correct.mp3');
const wrongSound = require('../assets/sounds/wrong.mp3');

const CORRECT_BG = "#D5F5E3";
const CORRECT_BORDER = "#2ECC71";
const CORRECT_TEXT = "#1D8348";
const DEFAULT_BORDER = "#D6D6D6";
const DEFAULT_BG = "#FFFFFF";
const WRONG_BG = "#FADBD8";
const WRONG_BORDER = "#E74C3C";
const WRONG_TEXT = "#922B21";

type Props = NativeStackScreenProps<RootStackParamList, "Quiz">

export default function QuizScreen({ navigation }: Props) {
    const [showConfetti, setShowConfetti] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string>("");
    const [questionTimes, setQuestionTimes] = useState<number[]>([]);
    const [showAnswer, setShowAnswer] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [isSoundOn, setIsSoundOn] = useState(true);
    const [questions, setQuestions] = useState<Array<any>>([]);
    const [score, setScore] = useState(0);

    const correctPlayer = useAudioPlayer(correctSound);
    const wrongPlayer = useAudioPlayer(wrongSound);

    useEffect(() => {
        const shuffled = shuffleArray(originalQuestions);
        setQuestions(shuffled);
    }, []);

    // Load saved preference
    useEffect(() => {
        const loadSoundPref = async () => {
            const pref = await AsyncStorage.getItem("soundPreference");
            if (pref !== null) {
                setIsSoundOn(pref === "true");
            }
        };
        loadSoundPref();
    }, []);

    // Toggle sound
    const toggleSound = async () => {
        const newPref = !isSoundOn;
        setIsSoundOn(newPref);
        await AsyncStorage.setItem("soundPreference", newPref.toString());
    };

    const playSound = (type: 'correct' | 'wrong') => {
        if (!isSoundOn) return;

        if (type === 'correct') {
            correctPlayer.seekTo(0);
            correctPlayer.play();
        } else {
            wrongPlayer.seekTo(0);
            wrongPlayer.play();
        }
    };

    // Handle Android back button
    useEffect(() => {
        const backAction = () => {
            handleExit();
            return true;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );
        return () => backHandler.remove();
    }, []);

    // Exit confirmation
    const handleExit = () => {
        Alert.alert(
            'Exit Quiz',
            'Are you sure you want to exit the quiz?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Yes, Exit',
                    onPress: () => {
                        navigation.navigate('Home');
                    },
                },
            ],
            { cancelable: true }
        );
    };

    // Handle option select
    const handleOptionPress = (option: string) => {
        setSelectedOption(option);
        setShowAnswer(true);

        const isCorrect = option === questions[currentQuestion].correctAnswer;

        if (isCorrect) {
            setScore(score + 1);
            setShowConfetti(true);   // Trigger confetti
            playSound('correct');
        } else {
            setShowConfetti(false);  // Do NOT trigger for wrong answers
            playSound('wrong');
        }

        // Record time taken for this question
        const updatedTimes = [...questionTimes];
        updatedTimes[currentQuestion] = currentTime;
        setQuestionTimes(updatedTimes);
    };

    // Next question
    const handleNext = () => {
        if (currentQuestion + 1 < questions.length) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption("");
            setShowAnswer(false);
            setCurrentTime(0);
            setShowConfetti(false);
        } else {
            navigation.navigate('Result', {
                score,
                total: questions.length,
                questionTimes,
            });
        }
    };

    const question = questions[currentQuestion];

    if (questions.length === 0) {
        return <View><Text>Loading...</Text></View>;
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.container}>
                {/* Top Section */}
                <View style={styles.topContainer}>
                    <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
                        <Ionicons name="chevron-back-outline" size={24} color="black" />
                    </TouchableOpacity>

                    <View style={styles.topRight}>
                        <TouchableOpacity onPress={toggleSound}>
                            {isSoundOn ? (
                                <Ionicons name="volume-high-outline" size={28} color={Colors.primary} />
                            ) : (
                                <Ionicons name="volume-mute-outline" size={28} color={Colors.primary} />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.headerContainer}>

                    {/* Top: Question label + count + timer */}
                    <View style={styles.topRow}>

                        {/* Left - Question label + Progress text */}
                        <View>
                            <Text style={styles.label}>Question</Text>

                            <Text style={styles.countText}>
                                {currentQuestion + 1} / {questions.length}
                            </Text>
                        </View>

                        {/* Right - Timer */}
                        <QuestionTimer
                            key={currentQuestion}
                            resetKey={currentQuestion}
                            isRunning={!showAnswer}
                            onTimeUpdate={(t: any) => setCurrentTime(t)}
                        />

                    </View>

                    {/* Bottom: Progress Bar */}
                    <QuestionProgress
                        current={currentQuestion + 1}
                        total={questions.length}
                    />

                </View>

                <View style={styles.questionContainer}>
                    <Text style={styles.question}>
                        {question.question}
                    </Text>
                </View>

                {question.options.map((option: string, index: number) => {
                    const isSelected = selectedOption === option;
                    const isCorrect = option === question.correctAnswer;
                    let bgColor = DEFAULT_BG;
                    let borderColor = DEFAULT_BORDER;
                    let textColor = "#333";

                    if (showAnswer) {
                        if (isCorrect) {
                            bgColor = CORRECT_BG;
                            borderColor = CORRECT_BORDER;
                            textColor = CORRECT_TEXT;
                        }
                        else if (isSelected) {
                            bgColor = WRONG_BG;
                            borderColor = WRONG_BORDER;
                            textColor = WRONG_TEXT;
                        }
                    }

                    return (
                        <TouchableOpacity
                            key={index}
                            style={[styles.optionButton, { backgroundColor: bgColor }]}
                            onPress={() => !showAnswer && handleOptionPress(option)}
                        >
                            <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                    );
                })}

                {/* Next Button */}
                {showAnswer && (
                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                        <Text style={styles.nextText}>
                            {currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
            {showConfetti && (
                <ConfettiCannon
                    count={80}
                    origin={{ x: 160, y: 0 }}
                    fadeOut
                    autoStart={true}
                />
            )}

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9f9f9',
    },
    topContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    exitButton: {
        padding: 0,
        borderRadius: 8,
    },
    topRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    speakerIcon: {
        marginRight: 6,
    },
    questionContainer: {
        marginVertical: 15,
    },
    question: {
        fontSize: 22,
        fontWeight: '600',
        textAlign: 'center',
        color: '#333',
    },
    optionButton: {
        padding: 15,
        marginVertical: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#fff',
    },
    optionText: {
        fontSize: 18,
        textAlign: 'center',
        color: '#333',
    },
    nextButton: {
        marginTop: 30,
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        borderRadius: 10,
    },
    nextText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    headerContainer: {
        marginBottom: 20,
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    label: {
        fontSize: 16,
        color: "#444",
        marginBottom: 2,
    },
    countText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#000",
    },
});
