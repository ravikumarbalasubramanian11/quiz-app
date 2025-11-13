import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, BackHandler, } from 'react-native';
import QuestionProgress from '../components/QuestionProgress';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConfettiCannon from 'react-native-confetti-cannon';
import QuestionTimer from '../components/QuestionTimer';
import { Ionicons } from '@expo/vector-icons';
import { questions } from '../data/questions';
import { useAudioPlayer } from 'expo-audio';

const correctSound = require('../assets/sounds/correct.mp3');
const wrongSound = require('../assets/sounds/wrong.mp3');

const CORRECT_BG = "#D5F5E3";   // soft mint green
const CORRECT_BORDER = "#2ECC71";
const CORRECT_TEXT = "#1D8348";
const DEFAULT_BG = "#FFFFFF";
const DEFAULT_BORDER = "#D6D6D6";
const WRONG_BG = "#FADBD8";   // soft peach/pink
const WRONG_BORDER = "#E74C3C";
const WRONG_TEXT = "#922B21";

export default function QuizScreen({ navigation }) {
    const [showConfetti, setShowConfetti] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [score, setScore] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [sound, setSound] = useState(null);
    const [questionTimes, setQuestionTimes] = useState([]); // ⏱ store time per question
    const [currentTime, setCurrentTime] = useState(0); // time spent on current question

    const correctPlayer = useAudioPlayer(correctSound);
    const wrongPlayer = useAudioPlayer(wrongSound);

    const playSound = (type) => {
        if (type === 'correct') {
            correctPlayer.seekTo(0);
            correctPlayer.play();
        } else {
            wrongPlayer.seekTo(0);
            wrongPlayer.play();
        }
    };

    // 🧹 Unload sound on unmount
    useEffect(() => {
        return sound ? () => sound.unloadAsync() : undefined;
    }, [sound]);

    // 🔙 Handle Android back button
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

    // 🚪 Exit confirmation
    const handleExit = () => {
        Alert.alert(
            'Exit Quiz',
            'Are you sure you want to exit the quiz?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Yes, Exit',
                    onPress: () => {
                        const attempted = currentQuestion + (showAnswer ? 1 : 0);
                        navigation.navigate('Result', {
                            score,
                            total: attempted || 1,
                            questionTimes,
                        });
                    },
                },
            ],
            { cancelable: true }
        );
    };

    // 🧩 Handle option select
    const handleOptionPress = (option) => {
        setSelectedOption(option);
        setShowAnswer(true);

        const isCorrect = option === questions[currentQuestion].correctAnswer;

        if (isCorrect) {
            setScore(score + 1);
            setShowConfetti(true);   // 🎉 Trigger confetti
            playSound('correct');
        } else {
            setShowConfetti(false);  // ❌ Do NOT trigger for wrong answers
            playSound('wrong');
        }

        // Record time taken for this question
        const updatedTimes = [...questionTimes];
        updatedTimes[currentQuestion] = currentTime;
        setQuestionTimes(updatedTimes);
    };

    // ⏭ Next question
    const handleNext = () => {
        if (currentQuestion + 1 < questions.length) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
            setShowAnswer(false);
            setCurrentTime(0);
            setShowConfetti(false); // reset 🎉
        } else {
            navigation.navigate('Result', {
                score,
                total: questions.length,
                questionTimes,
            });
        }
    };

    const question = questions[currentQuestion];

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.container}>
                {/* 🔝 Top Section */}
                <View style={styles.topContainer}>
                    <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
                        <Ionicons name="chevron-back-outline" size={24} color="black" />
                    </TouchableOpacity>

                    <View style={styles.topRight}>
                        <Ionicons
                            name="volume-high-outline"
                            size={28}
                            color="#007AFF"
                            style={styles.speakerIcon}
                        />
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
                            onTimeUpdate={(t) => setCurrentTime(t)}
                        />

                    </View>

                    {/* Bottom: Progress Bar */}
                    <QuestionProgress
                        current={currentQuestion + 1}
                        total={questions.length}
                    />

                </View>

                {/* 🧠 Question */}
                <View style={styles.questionContainer}>
                    <Text style={styles.question}>
                        {question.question}
                    </Text>
                </View>

                {/* 📝 Options */}
                {question.options.map((option, index) => {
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

                {/* ⏭ Next Button */}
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
                    origin={{ x: 160, y: 0 }}  // middle-top
                    fadeOut
                    autoStart={true}
                />
            )}

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f0f0f0',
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
        backgroundColor: '#007AFF',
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
