import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Ex05() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        Alert.alert('Thông tin đăng nhập', `Email: ${username}\nMật khẩu: ${password}`);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Nhập email"
                value={username}
                onChangeText={setUsername}
                placeholderTextColor="#000000"

            />
            <TextInput
                style={styles.input}
                placeholder="Nhập mật khẩu"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                placeholderTextColor="#000000"
            />
            <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.buttonText}>Đăng nhập</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#f9fafb',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    buttonText: {
        fontSize: 18,
        borderWidth: 2,
        borderColor: '#2563eb',
        borderRadius: 8,
        backgroundColor: '#2563eb',
        alignItems: 'center',
        padding: 10,
        fontWeight: '600',
        color: '#fff',
        textAlign: 'center',
    }
});
