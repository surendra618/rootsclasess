import axios from 'axios';
import api from './endpoints';
import useStudentStore from '../Store/studentstore';

const API_ORIGIN = new URL(api.student.login).origin;
const EXPIRED_MESSAGES = ['Invalid token', 'User not found'];

// Sends the login token with every request to our own API, and only there.
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  const isOurApi = new URL(config.url, window.location.origin).origin === API_ORIGIN;
  if (token && isOurApi && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login tokens last 7 days. After that, ask the person to sign in again.
axios.interceptors.response.use(undefined, (error) => {
  const isExpired =
    error.response?.status === 401 && EXPIRED_MESSAGES.includes(error.response.data?.message);
  if (isExpired && localStorage.getItem('token')) {
    localStorage.removeItem('user');
    useStudentStore.getState().logout();
    window.location.assign('/login');
  }
  return Promise.reject(error);
});
