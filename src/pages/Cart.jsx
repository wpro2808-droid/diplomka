import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import styles from './Cart.module.scss';

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className={styles.cart}>
        <h1 className={styles.cart__title}>Корзина</h1>
        <p className={styles.cart__empty}>Корзина пуста.</p>
        <Link to="/" className={styles.cart__backLink}>
          ← Вернуться к товарам
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <h1 className={styles.cart__title}>Корзина</h1>

      <div className={styles.cart__list}>
        {items.map((item) => (
          <div key={item.id} className={styles.cart__item}>
            <img className={styles.cart__image} src={item.thumbnail} alt={item.title} />

            <div className={styles.cart__info}>
              <p className={styles.cart__itemTitle}>{item.title}</p>
              <p className={styles.cart__itemPrice}>{item.price.toFixed(2)} $</p>
            </div>

            <div className={styles.cart__quantity}>
              <button
                type="button"
                className={styles.cart__quantityButton}
                onClick={() => decreaseQuantity(item.id)}
              >
                −
              </button>
              <span className={styles.cart__quantityValue}>{item.quantity}</span>
              <button
                type="button"
                className={styles.cart__quantityButton}
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>
            </div>

            <p className={styles.cart__itemTotal}>{(item.price * item.quantity).toFixed(2)} $</p>

            <button
              type="button"
              className={styles.cart__remove}
              onClick={() => removeFromCart(item.id)}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>

      <div className={styles.cart__footer}>
        <button type="button" className={styles.cart__clear} onClick={clearCart}>
          Очистить корзину
        </button>
        <p className={styles.cart__total}>Итого: {total.toFixed(2)} $</p>
      </div>
    </div>
  );
};

export default Cart;
