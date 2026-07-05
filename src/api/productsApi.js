import api from './common';

export const LIMIT = 12;

export const getProducts = async (skip, sortBy, order) => {
  const { data } = await api.get('/products', {
    params: { limit: LIMIT, skip, sortBy, order },
  });
  return data;
};

export const getProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};
