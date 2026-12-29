
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Adiciona o token JWT automaticamente nas requisições.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vida_mais_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Trata sessões expiradas ou tokens inválidos.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('vida_mais_token');
    }

    return Promise.reject(error);
  }
);

export default api;
