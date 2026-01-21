import axios from 'axios';

// Create axios instance with base URL
export const authAPI = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todosAPI = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
authAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

todosAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
authAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data on 401
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

todosAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const auth = {
  login: (credentials) => authAPI.post('/auth/login', credentials),
  register: (userData) => authAPI.post('/auth/register', userData),
  getProfile: () => authAPI.get('/auth/me'),
  updateProfile: (userData) => authAPI.put('/auth/me', userData),
};

// Todos API calls
export const todos = {
  getAll: () => todosAPI.get('/todos'),
  getById: (id) => todosAPI.get(`/todos/${id}`),
  create: (todoData) => todosAPI.post('/todos', todoData),
  update: (id, todoData) => todosAPI.put(`/todos/${id}`, todoData),
  delete: (id) => todosAPI.delete(`/todos/${id}`),
  toggleComplete: (id, completed) => todosAPI.patch(`/todos/${id}`, { is_completed: completed }),
};

export default {
  auth,
  todos,
};