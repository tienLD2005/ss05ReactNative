import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TodoItemProps {
    task: string;
    onDelete: () => void;
}

export default function TodoItem({ task, onDelete }: TodoItemProps) {
    return (
        <View style={styles.row}>
            <Text style={styles.text}>• {task}</Text>
            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                <Text style={styles.deleteText}>Xóa</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    text: {
        fontSize: 18,
        color: '#333',
        flex: 1,
    },
    deleteButton: {
        backgroundColor: '#ff3b30',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginLeft: 12,
    },
    deleteText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
