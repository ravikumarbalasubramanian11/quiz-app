import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, BackHandler } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

export default function ResultScreen({ route, navigation }) {
    const { score, total, questionTimes = [] } = route.params;

    // 🧮 Calculate time values
    const totalTime = questionTimes.reduce((a, b) => a + b, 0);
    const avgTime = (totalTime / questionTimes.length || 0).toFixed(1);

    // 🔙 Handle Android back button
    React.useEffect(() => {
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
        <View style={styles.container}>
            <Text style={styles.title}>🎉 Quiz Completed!</Text>

            {/* 📊 Stats Card */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Your Performance</Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Score</Text>
                    <Text style={styles.value}>{score} / {total}</Text>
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

            {/* Restart Button */}
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Home')}
            >
                <Text style={styles.buttonText}>Restart Quiz Now</Text>
            </TouchableOpacity>

            {/* 🎉 Confetti */}
            <ConfettiCannon count={250} origin={{ x: -10, y: 0 }} fadeOut />
        </View>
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

    // 📊 Stats Card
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
        backgroundColor: '#007AFF',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
    },
});
