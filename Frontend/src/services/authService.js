import api from './api';

export const login = async (username, password) => {
  const res = await api.post('/api/auth/login', { username, password });
  return res.data; // { token, userId, username, email, firstName, lastName, role }
};

export const signup = async (username, email, password, firstName, lastName) => {
  const res = await api.post('/api/auth/signup', { username, email, password, firstName, lastName });
  return res.data;
};
