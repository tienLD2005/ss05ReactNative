import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ex04() {
    // State lưu trạng thái "đã thích" hay chưa
    const [liked, setLiked] = useState(false);

    // Hàm toggle trạng thái
    const handleToggle = () => {
        setLiked(!liked);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.button, liked ? styles.buttonLiked : styles.buttonUnliked]}
                onPress={handleToggle}
            >
                <Text style={styles.text}>
                    {liked ? 'Đã thích' : 'Thích'}
                </Text>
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
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonUnliked: {
        backgroundColor: '#ccc',
    },
    buttonLiked: {
        backgroundColor: '#007AFF',
    },
    text: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
