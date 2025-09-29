import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ex08() {
    const [display, setDisplay] = useState('0');
    const [firstNumber, setFirstNumber] = useState<string | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecond, setWaitingForSecond] = useState(false);

    const handleNumberPress = (num: string) => {
        if (waitingForSecond) {
            setDisplay(num);
            setWaitingForSecond(false);
        } else {
            setDisplay(prev => (prev === '0' ? num : prev + num));
        }
    };

    const handleOperatorPress = (op: string) => {
        setFirstNumber(display);
        setOperator(op);
        setWaitingForSecond(true);
    };

    const handleEqualPress = () => {
        if (firstNumber !== null && operator !== null) {
            const a = parseFloat(firstNumber);
            const b = parseFloat(display);
            let result = 0;

            switch (operator) {
                case '+':
                    result = a + b;
                    break;
                case '-':
                    result = a - b;
                    break;
                case '*':
                    result = a * b;
                    break;
                case '/':
                    result = b !== 0 ? a / b : NaN;
                    break;
            }
            setDisplay(result.toString());
            setFirstNumber(null);
            setOperator(null);
            setWaitingForSecond(false);
        }
    };

    const handleClear = () => {
        setDisplay('0');
        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecond(false);
    };

    const renderButton = (label: string, onPress: () => void, extraStyle = {}) => (
        <TouchableOpacity style={[styles.button, extraStyle]} onPress={onPress}>
            <Text style={styles.buttonText}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.display}>
                <Text style={styles.displayText}>{display}</Text>
            </View>

            <View style={styles.row}>
                {renderButton('7', () => handleNumberPress('7'))}
                {renderButton('8', () => handleNumberPress('8'))}
                {renderButton('9', () => handleNumberPress('9'))}
                {renderButton('/', () => handleOperatorPress('/'), styles.opButton)}
            </View>
            <View style={styles.row}>
                {renderButton('4', () => handleNumberPress('4'))}
                {renderButton('5', () => handleNumberPress('5'))}
                {renderButton('6', () => handleNumberPress('6'))}
                {renderButton('*', () => handleOperatorPress('*'), styles.opButton)}
            </View>
            <View style={styles.row}>
                {renderButton('1', () => handleNumberPress('1'))}
                {renderButton('2', () => handleNumberPress('2'))}
                {renderButton('3', () => handleNumberPress('3'))}
                {renderButton('-', () => handleOperatorPress('-'), styles.opButton)}
            </View>
            <View style={styles.row}>
                {renderButton('0', () => handleNumberPress('0'), { flex: 2 })}
                {renderButton('=', handleEqualPress, styles.eqButton)}
                {renderButton('+', () => handleOperatorPress('+'), styles.opButton)}
            </View>
            <View style={styles.row}>
                {renderButton('C', handleClear, { backgroundColor: '#d9534f', flex: 4 })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
        padding: 16,
        justifyContent: 'flex-end',
    },
    display: {
        backgroundColor: '#000',
        padding: 20,
        borderRadius: 8,
        marginBottom: 16,
        alignItems: 'flex-end',
    },
    displayText: {
        fontSize: 36,
        color: '#fff',
    },
    row: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    button: {
        flex: 1,
        backgroundColor: '#e0e0e0',
        marginHorizontal: 4,
        paddingVertical: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    opButton: {
        backgroundColor: '#0275d8',
    },
    eqButton: {
        backgroundColor: '#5cb85c',
    },
    buttonText: {
        fontSize: 20,
        color: '#000',
        fontWeight: '600',
    },
});
