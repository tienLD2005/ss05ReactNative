import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ex10() {
    const [red, setRed] = useState(0);
    const [green, setGreen] = useState(0);
    const [blue, setBlue] = useState(0);

    const changeColor = (
        color: 'red' | 'green' | 'blue',
        amount: number
    ) => {
        if (color === 'red') {
            setRed(prev => Math.min(255, Math.max(0, prev + amount)));
        } else if (color === 'green') {
            setGreen(prev => Math.min(255, Math.max(0, prev + amount)));
        } else {
            setBlue(prev => Math.min(255, Math.max(0, prev + amount)));
        }
    };

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.preview,
                    { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
                ]}
            />

            <View style={styles.row}>
                <Text style={styles.label}>Red: {red}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('red', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('red', +15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Green: {green}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('green', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('green', +15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Blue: {blue}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('blue', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => changeColor('blue', +15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'flex-start',
        backgroundColor: '#f9fafb',
    },
    preview: {
        height: 180,
        borderRadius: 12,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    label: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    buttons: {
        flexDirection: 'row',
        gap: 10,
    },
    button: {
        backgroundColor: '#0275d8',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        marginHorizontal: 4,
    },
    buttonText: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },
});
