import api from './api';

export const getCart = async () => {
  const res = await api.get('/api/cart');
  return res.data;
};

export const addToCart = async (productId, quantity = 1) => {
  const res = await api.post('/api/cart/add', { productId, quantity });
  return res.data;
};

export const updateQuantity = async (itemId, quantity) => {
  const res = await api.put(`/api/cart/${itemId}`, { quantity });
  return res.data;
};

export const removeFromCart = async (itemId) => {
  const res = await api.delete(`/api/cart/${itemId}`);
  return res.data;
};

export const clearCart = async () => {
  const res = await api.delete('/api/cart/clear');
  return res.data;
};
