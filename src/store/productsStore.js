import { create } from 'zustand';
import { getProducts } from '../api';

const LIMIT = 12;

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  page: 0,
  sortBy: 'title',
  order: 'asc',

  setPage: (page) => set({ page }),
  setSortBy: (sortBy) => set({ sortBy }),
  setOrder: (order) => set({ order }),

  fetchProducts: async () => {
    const { page, sortBy, order } = get();
    set({ loading: true, error: null });
    try {
      const data = await getProducts(page * LIMIT, sortBy, order);
      set({ products: data.products, total: data.total, loading: false });
    } catch {
      set({ error: 'Не удалось загрузить данные.', loading: false });
    }
  },
}));

export { LIMIT };
