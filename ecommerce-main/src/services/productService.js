import api from './api';

export const getAllProducts = async (params = {}) => {
  const res = await api.get('/api/products', { params });
  return res.data;
};

export const getFeaturedProducts = async () => {
  const res = await api.get('/api/products/featured');
  return res.data;
};

export const getProductById = async (id) => {
  const res = await api.get(`/api/products/${id}`);
  return res.data;
};

export const getProductImageUrl = (imageUrl) => {
  if (!imageUrl) return 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400';
  if (imageUrl.startsWith('http')) return imageUrl;
  return `http://localhost:9090/back1${imageUrl}`;
};
