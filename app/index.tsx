import React from 'react'
import { FlatList, StyleSheet, Text } from 'react-native'
import Ex01 from './Ex01'
import Ex02 from './Ex02'
import Ex03 from './Ex03'
import Ex04 from './Ex04'
import Ex05 from './Ex05'
import Ex06 from './Ex06'
import Ex08 from './Ex08'
import Ex09 from './Ex09'
import Ex10 from './Ex10'

export default function index() {
    return (
        <>
            <FlatList
                data={[1]}
                renderItem={null}
                ListHeaderComponent={
                    <>
                        <Text style={styles.title}>Bai 1</Text>
                        <Ex01 />

                        <Text style={styles.title}>Bai 2</Text>
                        <Ex02 />

                        <Text style={styles.title}>Bai 3</Text>
                        <Ex03 />

                        <Text style={styles.title}>Bai 4</Text>
                        <Ex04 />

                        <Text style={styles.title}>Bai 5</Text>
                        <Ex05 />

                        <Text style={styles.title}>Bai 6 + 7</Text>
                        <Ex06 />

                        <Text style={styles.title}>Bai 8</Text>
                        <Ex08 />

                        <Text style={styles.title}>Bai 9</Text>
                        <Ex09 />

                        <Text style={styles.title}>Bai 10</Text>
                        <Ex10 />
                    </>
                }
            />

        </>
    )
}
const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    }
})
