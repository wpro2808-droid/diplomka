import { useEffect } from 'react';
import ReactPaginateImport from 'react-paginate';
import { useProductsStore } from '../store/productsStore';
import { LIMIT } from '../api';
import ProductCard from '../components/ProductCard.jsx';
import styles from './Home.module.scss';

const ReactPaginate = ReactPaginateImport.default || ReactPaginateImport;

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

          {pageCount > 1 && (
            <ReactPaginate
              forcePage={page}
              pageCount={pageCount}
              onPageChange={({ selected }) => setPage(selected)}
              previousLabel="← Назад"
              nextLabel="Вперёд →"
              breakLabel="..."
              pageRangeDisplayed={2}
              marginPagesDisplayed={1}
              containerClassName={styles.home__pagination}
              pageClassName={styles.home__pageItemWrap}
              pageLinkClassName={styles.home__pageItem}
              previousClassName={styles.home__pageItemWrap}
              nextClassName={styles.home__pageItemWrap}
              previousLinkClassName={styles.home__pageItem}
              nextLinkClassName={styles.home__pageItem}
              breakClassName={styles.home__pageItemWrap}
              breakLinkClassName={styles.home__pageItem}
              activeLinkClassName={styles['home__pageItem--active']}
              disabledLinkClassName={styles['home__pageItem--disabled']}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Home;

