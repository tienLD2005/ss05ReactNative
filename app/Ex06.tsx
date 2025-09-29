import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, TextInput, View } from 'react-native';
import TodoItem from './TodoItem';

export default function Ex06() {
    const [task, setTask] = useState('');
    const [todos, setTodos] = useState<string[]>([
        'Học React Native',
        'Làm bài tập',
    ]);

    const addTask = () => {
        if (task.trim() !== '') {
            setTodos([...todos, task.trim()]);
            setTask('');
        }
    };

    const deleteTask = (index: number) => {
        setTodos(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Nhập công việc..."
                    value={task}
                    onChangeText={setTask}
                    placeholderTextColor="#000000"
                />
                <Button title="Thêm" onPress={addTask} />
            </View>

            <FlatList
                data={todos}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <TodoItem task={item} onDelete={() => deleteTask(index)} />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9fafb',
    },
    inputRow: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
        gap: 10,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
        backgroundColor: '#fff',
    },
});
