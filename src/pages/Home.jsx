import { useEffect } from 'react';
import { useProductsStore } from '../store/productsStore';
import { LIMIT } from '../api';
import ProductCard from '../components/ProductCard.jsx';
import styles from './Home.module.scss';

// Строит список страниц для отображения: [0, 1, 2, 3, '...', 14, 15, 16]
// Всегда показывает первые/последние страницы + пару соседних с текущей.
const buildPageList = (current, total, siblingCount = 1, boundaryCount = 2) => {
  if (total <= 0) return [];

  const pages = new Set();

  for (let i = 0; i < Math.min(boundaryCount, total); i++) pages.add(i);
  for (let i = Math.max(0, total - boundaryCount); i < total; i++) pages.add(i);
  for (let i = Math.max(0, current - siblingCount); i <= Math.min(total - 1, current + siblingCount); i++) {
    pages.add(i);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const result = [];
  let prev = null;

  for (const p of sorted) {
    if (prev !== null && p - prev > 1) {
      result.push('...');
    }
    result.push(p);
    prev = p;
  }

  return result;
};

const Pagination = ({ page, pageCount, onPageChange }) => {
  if (pageCount <= 1) return null;

  const pages = buildPageList(page, pageCount);

  return (
    <div className={styles.home__pagination}>
      <button
        type="button"
        className={`${styles.home__pageItem} ${page === 0 ? styles['home__pageItem--disabled'] : ''}`}
        onClick={() => page > 0 && onPageChange(page - 1)}
        disabled={page === 0}
      >
        ← Назад
      </button>

      {pages.map((item, index) =>
        item === '...' ? (
          <span key={`dots-${index}`} className={styles.home__pageItem}>
            ...
          </span>
        ) : (
          <button
            type="button"
            key={item}
            className={`${styles.home__pageItem} ${item === page ? styles['home__pageItem--active'] : ''}`}
            onClick={() => onPageChange(item)}
          >
            {item + 1}
          </button>
        )
      )}

      <button
        type="button"
        className={`${styles.home__pageItem} ${page === pageCount - 1 ? styles['home__pageItem--disabled'] : ''}`}
        onClick={() => page < pageCount - 1 && onPageChange(page + 1)}
        disabled={page === pageCount - 1}
      >
        Вперёд →
      </button>
    </div>
  );
};

const Home = () => {
  const products = useProductsStore((state) => state.products);
  const total = useProductsStore((state) => state.total);
  const loading = useProductsStore((state) => state.loading);
  const error = useProductsStore((state) => state.error);
  const page = useProductsStore((state) => state.page);
  const sortBy = useProductsStore((state) => state.sortBy);

  const setPage = useProductsStore((state) => state.setPage);
  const setSortBy = useProductsStore((state) => state.setSortBy);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [page, sortBy, fetchProducts]);

  const pageCount = Math.ceil(total / LIMIT);

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setPage(0);
  };

  return (
    <div className={styles.home}>
      <div className={styles.home__header}>
        <h1 className={styles.home__title}>Товары</h1>

        <select className={styles.home__select} value={sortBy} onChange={handleSortChange}>
          <option value="title">По названию</option>
          <option value="price">По цене</option>
          <option value="stock">По количеству</option>
        </select>
      </div>

      {loading && <p className={styles.home__state}>Загрузка...</p>}

      {!loading && error && (
        <p className={`${styles.home__state} ${styles['home__state--error']}`}>{error}</p>
      )}

      {!loading && !error && (
        <>
          <div className={styles.home__grid}>
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};

export default Home;

