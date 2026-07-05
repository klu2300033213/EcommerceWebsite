import api from './api';

export const placeOrder = async (shippingAddress) => {
  const res = await api.post('/api/orders/place', { shippingAddress });
  return res.data;
};

export const getMyOrders = async () => {
  const res = await api.get('/api/orders');
  return res.data;
};

export const getOrderById = async (id) => {
  const res = await api.get(`/api/orders/${id}`);
  return res.data;
};
