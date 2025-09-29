import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ex09() {
    const [light, setLight] = useState<'red' | 'yellow' | 'green'>('red');

    const handleNext = () => {
        if (light === 'green') setLight('yellow');
        else if (light === 'yellow') setLight('red');
        else setLight('green');
    };

    const renderLight = (color: 'red' | 'yellow' | 'green') => (
        <View
            style={[
                styles.light,
                { backgroundColor: color },
                light === color ? styles.active : styles.inactive,
            ]}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.trafficLight}>
                {renderLight('red')}
                {renderLight('yellow')}
                {renderLight('green')}
            </View>

            <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Chuyển Đèn</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
    },
    trafficLight: {
        width: 100,
        backgroundColor: '#333',
        paddingVertical: 20,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 30,
    },
    light: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginVertical: 10,
    },
    active: {
        opacity: 1,
    },
    inactive: {
        opacity: 0.2,
    },
    button: {
        backgroundColor: '#0275d8',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    buttonText: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
});
