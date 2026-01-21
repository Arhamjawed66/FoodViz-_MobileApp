import * as React from 'react';
import { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
    const [barcode, setBarcode] = useState('');

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1046/1046774.png' }}
                style={{ width: 100, height: 100, marginBottom: 20 }}
            />
            <Text style={styles.title}>Food Product Visualizer</Text>

            <View style={styles.buttonContainer}>
                <Button
                    title="Scan QR / Barcode"
                    onPress={() => navigation.navigate('Scanner')}
                />
            </View>

            <Text style={styles.subtitle}>-- OR --</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter Barcode Manually"
                    value={barcode}
                    onChangeText={setBarcode}
                />
                <Button
                    title="View Product"
                    onPress={() => {
                        if (barcode) navigation.navigate('ProductDetail', { barcode });
                    }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f0f9f0', // Light emerald background
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40,
        color: '#004d00', // Dark emerald
    },
    subtitle: {
        marginVertical: 20,
        color: '#006600', // Emerald green
    },
    buttonContainer: {
        width: '100%',
        marginBottom: 20,
    },
    inputContainer: {
        width: '100%',
    },
    input: {
        borderWidth: 1,
        borderColor: '#00aa00', // Emerald border
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        backgroundColor: '#fff',
    }
});
