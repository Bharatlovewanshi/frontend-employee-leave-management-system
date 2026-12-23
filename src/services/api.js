
import axios from 'axios';

export const SERVICE_URLS = {
  ADMIN: import.meta.env.VITE_ADMIN_API_URL || '/admin-api',
  MANAGER: import.meta.env.VITE_MANAGER_API_URL || '/manager-api',
  EMPLOYEE: import.meta.env.VITE_EMPLOYEE_API_URL || '/employee-api'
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
