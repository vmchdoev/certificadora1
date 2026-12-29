
import api from './api';

const TOKEN_KEY = 'vida_mais_token';
const USER_KEY = 'vida_mais_user';

export const authService = {
  async login(email, password) {
    const response = await api.post('/auth/login', {
      email,
      password
    });

    const { token, user } = response.data;

    localStorage.setItem(TOKEN_KEY, token);

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }

    return response.data;
  },

  async register(name, email, password) {
    const response = await api.post('/auth/register', {
      name,
      email,
      password
    });

    return response.data;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

getUser() {
  const user = localStorage.getItem(USER_KEY);

  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
},

  isAuthenticated() {
    return Boolean(this.getToken());
  }
};
