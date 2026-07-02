import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import styles from './ProductCard.module.scss';

const ProductCard = ({ id, thumbnail, title, description, price, stock, discountPercentage }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const discountedPrice = price - (price * discountPercentage / 100);

  const handleAddToCart = () => {
    addToCart({ id, title, thumbnail, price: discountedPrice });
  };

  return (
    <div className={styles.card}>
      <div className={styles['card__image-wrapper']}>
        <img className={styles.card__image} src={thumbnail} alt={title} />
      </div>

      <div className={styles.card__body}>
        <h3 className={styles.card__title}>{title}</h3>
        <p className={styles.card__description}>{description}</p>

        <div className={styles.card__meta}>
          <div className={styles.card__price}>
            <span className={styles['card__price-old']}>{price}</span>
            <span className={styles['card__price-new']}>{discountedPrice.toFixed(2)}</span>
          </div>
          <span className={styles.card__stock}>В наличии: {stock}</span>
        </div>

        <div className={styles.card__actions}>
          <Link to={`/products/${id}`} className={styles.card__button}>
            Подробнее
          </Link>
          <button type="button" className={styles.card__cartButton} onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
