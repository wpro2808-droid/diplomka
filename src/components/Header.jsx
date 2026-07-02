import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import styles from './Header.module.scss';

const Header = () => {
  const items = useCartStore((state) => state.items);
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <Link to="/" className={styles.header__logo}>
          MyShop
        </Link>

        <Link to="/cart" className={styles.header__cart}>
          <span className={styles.header__cartIconWrapper}>
            <svg
              className={styles.header__cartIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {itemsCount > 0 && <span className={styles.header__badge}>{itemsCount}</span>}
          </span>
          <span className={styles.header__cartLabel}>Корзина</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
