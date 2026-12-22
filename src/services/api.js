<<<<<<< HEAD

import axios from 'axios';

export const SERVICE_URLS = {
  ADMIN: process.env.REACT_APP_ADMIN_URL || '/admin-api',
  MANAGER: process.env.REACT_APP_MANAGER_URL || '/manager-api',
  EMPLOYEE: process.env.REACT_APP_EMPLOYEE_URL || '/employee-api'
};

const createAxiosInstance = (baseURL) => {
  const instance = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Attach JWT token to every request
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');

      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  // Handle unauthorized responses
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Redirect only once
        if (
          window.location.pathname !== '/login' &&
          window.location.pathname !== '/'
        ) {
          window.location.href = '/login';
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export const adminApi = createAxiosInstance(SERVICE_URLS.ADMIN);
export const managerApi = createAxiosInstance(SERVICE_URLS.MANAGER);
export const employeeApi = createAxiosInstance(SERVICE_URLS.EMPLOYEE);
=======
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function getErrorMessage(error) {
  return error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    'Something went wrong. Please try again.'
}

export default api
>>>>>>> 1e4bd6ca75d7d241cb1ac7206940367058e314b1
