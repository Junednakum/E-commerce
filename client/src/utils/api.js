/**
 * @file api.js
 * @description Axios HTTP client configuration with JWT automatic interceptors and token refresh logic
 */

import axios from 'axios';

// Create standard instance
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // send cookies automatically for refresh endpoints
});

// Store references
let accessToken = '';

/**
 * Update the active in-memory access token
 * @param {string} token - JWT Access Token
 */
export const setAccessToken = (token) => {
  accessToken = token;
};

// Request Interceptor: Attach access token to headers
api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Seamlessly refresh expired access token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If the request was the refresh token request itself, reject immediately
    if (originalRequest.url && originalRequest.url.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    // Check if error is 401 Unauthorized and request has not been retried yet
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to call the refresh endpoint to obtain a new access token
        const response = await axios.post('/api/auth/refresh', {}, { withCredentials: true });
        
        if (response.data && response.data.success) {
          const newAccessToken = response.data.data.accessToken;
          
          // Update in-memory reference
          setAccessToken(newAccessToken);
          
          // Retry original request with the new access token
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh token is expired or invalid, trigger logout / clear state
        console.warn('Session expired. Redirecting to login.');
        setAccessToken('');
        
        // Dispatch custom event to let React/Redux components know they should log out
        window.dispatchEvent(new Event('session-expired'));
        
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
