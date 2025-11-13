import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

type Props = {
    isSoundOn: boolean;
    toggleSound: () => void;
};

export default function SoundToggle({ isSoundOn, toggleSound }: Props) {
    return (
        <TouchableOpacity onPress={toggleSound}>
            {isSoundOn ? (
                <Ionicons name="volume-high-outline" size={28} color={Colors.primary} />
            ) : (
                <Ionicons name="volume-mute-outline" size={28} color={Colors.primary} />
            )}
        </TouchableOpacity>
    );
}