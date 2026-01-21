# Mobile App Fixes TODO

## Backend Fixes
- [x] Update server.js to use IP 192.168.0.110 (uploads folder already served statically)

## Frontend Fixes
- [x] Update api.js HOST to 192.168.0.110
- [x] Update ProductDetailScreen.js to use useState/useEffect for route.params.product
- [x] Update ProductDetailScreen.js HOST to 192.168.0.110
- [x] Fix modelUrl construction with /uploads/ prefix
- [x] Add javaScriptEnabled and domStorageEnabled to WebView

## Scanner Logic
- [x] ScannerScreen.js already extracts ID from URL correctly
- [x] ScannerScreen.js already passes full product object via navigation

## Testing
- [ ] Test data transfer from ScannerScreen to ProductDetailScreen
- [ ] Test 3D model rendering in WebView
- [ ] Verify backend serves .glb files correctly
