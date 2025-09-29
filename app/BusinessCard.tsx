import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

interface BusinessCardProps {
    avatarUrl?: string;
    name?: string;
    jobTitle?: string;
    contactInfo?: string;
}

export default function BusinessCard({
    avatarUrl,
    name,
    jobTitle,
    contactInfo,
}: BusinessCardProps) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.title}>{jobTitle}</Text>
            <Text style={styles.contact}>{contactInfo}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        alignItems: 'center',
        backgroundColor: '#f0f4f8',
        padding: 20,
        margin: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 12,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#333',
    },
    title: {
        fontSize: 16,
        color: '#666',
        marginBottom: 6,
    },
    contact: {
        fontSize: 14,
        color: '#007AFF',
    },
});
