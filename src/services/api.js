import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://medicwatch-core-backend.onrender.com/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('@paramedic_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 403) {
      console.warn('Security Boundary Action: Tenant suspended. Clearing active session token.');
      await AsyncStorage.removeItem('@paramedic_token');
      // In a real app ecosystem, trigger a global event or emitter to reset navigation tree to root
    }
    return Promise.reject(error);
  }
);

export default api;