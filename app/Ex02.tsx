import React from 'react';
import { ScrollView } from 'react-native';
import BusinessCard from './BusinessCard';

export default function Ex02() {
    return (
        <ScrollView>
            <BusinessCard
                avatarUrl="https://i.pravatar.cc/150?img=1"
                name="Nguyễn Văn A"
                jobTitle="Lập trình viên React Native"
                contactInfo="📧 nguyenvana@example.com"
            />
            <BusinessCard
                avatarUrl="https://i.pravatar.cc/150?img=2"
                name="Trần Thị B"
                jobTitle="UI/UX Designer"
                contactInfo="📞 0909 123 456"
            />
        </ScrollView>
    );
}
