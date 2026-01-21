import axios from 'axios';

// Aapka confirmed IP address
const HOST = '192.168.100.18'; // Updated IP address
const API_URL = `http://${HOST}:5004/api`;

const api = axios.create({
    baseURL: API_URL,
    timeout: 5000, // 5 seconds timeout taake loading stuck na ho
});

export const getProducts = async () => {
    try {
        // Hum backend se 'all=true' maang rahe hain taake wo pagination bypass karde
        const response = await api.get('/products?all=true');
        
        // Check: Agar backend pagination object bhej raha hai {products: [...]}
        // Toh hum sirf array return karenge
        if (response.data && response.data.products) {
            return response.data.products;
        }
        
        // Agar backend direct array bhej raha hai [...]
        return response.data;
    } catch (error) {
        console.error('API Error (getProducts):', error.message);
        throw error;
    }
};

export const getProductByBarcode = async (barcode) => {
    try {
        const response = await api.get(`/products/${barcode}`);
        return response.data;
    } catch (error) {
        console.error('API Error (getProductByBarcode):', error.message);
        throw error;
    }
};

export default api;