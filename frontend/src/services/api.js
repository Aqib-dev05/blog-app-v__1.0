import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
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

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Posts API
export const postsAPI = {
  // Get all posts
  getAll: () => api.get('/posts'),
  
  // Get single post
  getById: (id) => api.get(`/posts/${id}`),
  
  // Create new post
  create: (postData) => api.post('/posts', postData),
  
  // Update post
  update: (id, postData) => api.put(`/posts/${id}`, postData),
  
  // Delete post
  delete: (id) => api.delete(`/posts/${id}`),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
