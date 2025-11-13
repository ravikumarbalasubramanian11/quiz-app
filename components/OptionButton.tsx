import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
    option: string;
    isCorrect: boolean;
    isSelected: boolean;
    showAnswer: boolean;
    onPress: () => void;
    stylesObj: any;
};

export default function OptionButton({
    option,
    isCorrect,
    isSelected,
    showAnswer,
    onPress,
    stylesObj,
}: Props) {

    let bgColor = "#FFFFFF";
    let borderColor = "#D6D6D6";
    let textColor = "#333";

    if (showAnswer) {
        if (isCorrect) {
            bgColor = "#D5F5E3";
            borderColor = "#2ECC71";
            textColor = "#1D8348";
        } else if (isSelected) {
            bgColor = "#FADBD8";
            borderColor = "#E74C3C";
            textColor = "#922B21";
        }
    }

    return (
        <TouchableOpacity
            style={[stylesObj.optionButton, { backgroundColor: bgColor }]}
            onPress={onPress}
        >
            <Text style={[stylesObj.optionText, { color: textColor }]}>
                {option}
            </Text>
        </TouchableOpacity>
    );
}
