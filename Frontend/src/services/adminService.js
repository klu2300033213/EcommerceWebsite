import api from './api';

export const adminCreateProduct = async (formData) => {
  const res = await api.post('/api/admin/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const adminUpdateProduct = async (id, formData) => {
  const res = await api.put(`/api/admin/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const adminDeleteProduct = async (id) => {
  const res = await api.delete(`/api/admin/products/${id}`);
  return res.data;
};
