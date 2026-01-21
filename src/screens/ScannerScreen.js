import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Alert, Dimensions, Animated, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { getProducts } from '../services/api';

const { width, height } = Dimensions.get('window');

export default function ScannerScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [products, setProducts] = useState([]);
  const laserPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        // Check karein ke backend se array mil rahi hai
        setProducts(Array.isArray(data) ? data : (data.products || []));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();

    Animated.loop(
      Animated.timing(laserPosition, {
        toValue: height * 0.4,
        duration: 2000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const handleBarCodeScanned = ({ data }) => {
    if (scanned) return;
    setScanned(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    let finalId = data;
    if (data.includes('/')) {
      const parts = data.split('/');
      finalId = parts[parts.length - 1];
    }

    const foundProduct = products.find(p => p.barcode === finalId || p._id === finalId);

    if (foundProduct) {
      console.log("✅ Bhej raha hoon:", foundProduct.name);

      // YAHAN CHECK KAREIN: Key ka naam 'product' hi hona chahiye
      navigation.navigate('ProductDetail', {
        product: foundProduct
      });

      setTimeout(() => setScanned(false), 2000);
    } else {
      Alert.alert('Not Found', 'Product database mein nahi mila.');
      setScanned(false);
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={{ color: 'white' }}>Enable Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />
      <View style={styles.scanArea}>
        <Animated.View style={[styles.laserLine, { transform: [{ translateY: laserPosition }] }]} />
      </View>
      <Text style={styles.instruction}>Scan a product barcode</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  btn: { backgroundColor: '#10b981', padding: 15, borderRadius: 10 },
  scanArea: {
    position: 'absolute', top: height * 0.3, left: width * 0.1,
    width: width * 0.8, height: height * 0.4,
    borderWidth: 2, borderColor: '#10b981', borderRadius: 20, overflow: 'hidden'
  },
  laserLine: { width: '100%', height: 3, backgroundColor: '#10b981' },
  instruction: { position: 'absolute', bottom: 50, width: '100%', textAlign: 'center', color: '#fff', fontSize: 16 }
});