import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    if (route.params?.product) {
      setProduct(route.params.product);
      setLoading(false);
    }
  }, [route.params]);

  if (loading || !product) {
    return (
      <View style={styles.center}><ActivityIndicator size="large" color="#10b981" /></View>
    );
  }

 

 // --- 🚀 UNIVERSAL SMART FETCHING ---
const HOST = '192.168.100.18';
const PORT = '5004';

let finalModelUrl = "";

if (product.modelUrl) {
    // 1. Pehle check karein agar URL pehle se hi 'http' se shuru ho raha hai (Tripo Link)
    if (product.modelUrl.startsWith('http')) {
        // Option A: Agar aap chahte hain ke pehle local check kare
        let fileName = product.modelUrl.split('/').pop().split('?')[0].trim();
        
        // Hum check karte hain: Kya ye file hamare 2 models mein se ek hai?
        if (fileName.includes('model-6953e5b4') || fileName.includes('model-6953df82')) {
            finalModelUrl = `http://${HOST}:${PORT}/uploads/${fileName}`;
            console.log("📂 Loading from LOCAL folder");
        } else {
            // Option B: Agar folder mein nahi hai, toh seedha Tripo ka original link use karein
            finalModelUrl = product.modelUrl;
            console.log("🌐 Loading from CLOUD (Tripo)");
        }
    } else {
        // Agar DB mein sirf naam likha hai (e.g. "pizza.glb")
        finalModelUrl = `http://${HOST}:${PORT}/uploads/${product.modelUrl.trim()}`;
    }
}

  return (
    <View style={styles.container}>
      {/* Dark Professional Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.categoryText}>3D VISUALIZATION</Text>
          <Text style={styles.title}>{product.name}</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>Rs.{product.price}</Text>
        </View>
      </View>

      {/* 3D Viewer with Advanced Lighting */}
      <View style={styles.modelContainer}>
        <WebView
          originWhitelist={['*']}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          mixedContentMode="always"
          style={styles.webview}
          source={{
            html: `
              <!DOCTYPE html>
              <html>
                <head>
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js"></script>
                  <style>
                    body { margin: 0; background-color: #111; display: flex; align-items: center; justify-content: center; height: 100vh; overflow: hidden; }
                    model-viewer { 
                      width: 100%; height: 100%; 
                      --poster-color: transparent;
                      --progress-bar-color: #10b981;
                    }
                  </style>
                </head>
                <body>
                  <model-viewer 
                    src="${finalModelUrl}" 
                    camera-controls 
                    auto-rotate 
                    shadow-intensity="2" 
                    shadow-softness="1"
                    exposure="1.2" 
                    environment-image="neutral"
                    auto-rotate-delay="1000"
                    interaction-prompt="auto"
                    crossorigin="anonymous">
                  </model-viewer>
                </body>
              </html>
            `
          }}
        />
      </View>

      {/* Action Footer */}
      <View style={styles.footer}>
        <View style={styles.infoRow}>
          <Text style={styles.description}>Experience your food in 360°. Rotate and zoom to see details.</Text>
        </View>
        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderButtonText}>Add to Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111' },
  header: { 
    paddingHorizontal: 20, 
    paddingTop: 50, 
    paddingBottom: 20, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333'
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backText: { color: '#10b981', fontSize: 28, fontWeight: 'bold' },
  categoryText: { color: '#10b981', fontSize: 10, letterSpacing: 2, fontWeight: 'bold' },
  title: { color: 'white', fontSize: 22, fontWeight: 'bold', textTransform: 'uppercase' },
  priceTag: { backgroundColor: '#10b98120', padding: 8, borderRadius: 10, borderWidth: 1, borderColor: '#10b981' },
  priceText: { color: '#10b981', fontWeight: 'bold', fontSize: 16 },
  modelContainer: { flex: 1, backgroundColor: '#111' },
  webview: { backgroundColor: 'transparent' },
  footer: { padding: 25, backgroundColor: '#1a1a1a', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  infoRow: { marginBottom: 20 },
  description: { color: '#999', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  orderButton: { backgroundColor: '#10b981', padding: 18, borderRadius: 15, alignItems: 'center' },
  orderButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});