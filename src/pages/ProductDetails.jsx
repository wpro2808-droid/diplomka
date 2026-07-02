import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { getProductById } from '../api';
import styles from './ProductDetails.module.scss';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProductById(id)
      .then((data) => setProduct(data))
      .catch(() => setError('Не удалось загрузить данные.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className={styles.details}>
        <p className={styles.details__state}>Загрузка...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.details}>
        <p className={`${styles.details__state} ${styles['details__state--error']}`}>{error}</p>
      </div>
    );
  }

  if (!product) return null;

  const discountedPrice = product.price - (product.price * product.discountPercentage / 100);

  return (
    <div className={styles.details}>
      <div className={styles.details__gallery}>
        <Swiper>
          {product.images.map((image, index) => (
            <SwiperSlide key={index} className={styles.details__slide}>
              <img className={styles.details__image} src={image} alt={product.title} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className={styles.details__info}>
        <h1 className={styles.details__title}>{product.title}</h1>
        <p className={styles.details__description}>{product.description}</p>

        <div className={styles.details__price}>
          <span className={styles['details__price-old']}>{product.price}</span>
          <span className={styles['details__price-new']}>{discountedPrice.toFixed(2)}</span>
        </div>

        <span className={styles.details__discount}>-{product.discountPercentage}%</span>

        <p className={styles.details__stock}>В наличии: {product.stock}</p>

        <Link to="/" className={styles.details__back}>
          Назад к товарам
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;
