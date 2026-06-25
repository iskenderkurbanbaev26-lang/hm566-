import './cart.scss';
import { useState } from 'react';
import { useCartStore } from '../../store/store';

const CartPage = () => {
    const cart = useCartStore((state) => state.cart);
    const addCart = useCartStore((state) => state.addCart);
    const decrementCart = useCartStore((state) => state.decrementCart);
    const deleteCart = useCartStore((state) => state.deleteCart);
    const clearCart = useCartStore((state) => state.clearCart);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

    return (
        <main className="cart-page">
            <div className="container">
                <div className="cart-page__header">
                    <h1 className="cart-page__title">Your cart</h1>
                    <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                        <p className="cart-page__summary">{cart.length} item{cart.length !== 1 ? 's' : ''} in cart</p>
                        {cart.length > 0 && (
                            <button className="cart-page__clear-btn" onClick={() => setConfirmOpen(true)}>Clear cart</button>
                        )}
                    </div>
                </div>

                {cart.length > 0 ? (
                    <>
                        <div className="cart-list">
                            {cart.map((item) => (
                                <article className="cart-item" key={item.id}>
                                    <div className="cart-item__media">
                                        <img src={item.image} alt={item.title} className="cart-item__image" />
                                    </div>
                                    <div className="cart-item__info">
                                        <h2 className="cart-item__title">{item.title}</h2>
                                        <p className="cart-item__category">{item.category}</p>
                                        <p className="cart-item__price">${item.price.toFixed(2)}</p>
                                        <div className="cart-item__controls">
                                            <button className="cart-item__btn" onClick={() => decrementCart(item)}>-</button>
                                            <span className="cart-item__count">{item.count}</span>
                                            <button className="cart-item__btn" onClick={() => addCart(item)}>+</button>
                                            <button className="cart-item__btn cart-item__btn--danger" onClick={() => deleteCart(item)}>Remove</button>
                                        </div>
                                    </div>
                                    <div className="cart-item__subtotal">
                                        ${ (item.price * item.count).toFixed(2) }
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="cart-total">
                            <span className="cart-total__label">Order total</span>
                            <span className="cart-total__value">${total.toFixed(2)}</span>
                        </div>
                    </>
                ) : (
                    <div className="cart-empty">Your cart is empty yet. Add products to see them here.</div>
                )}
            </div>

            {confirmOpen && (
                <div className="confirm-modal">
                    <div className="confirm-modal__overlay" onClick={() => setConfirmOpen(false)} />
                    <div className="confirm-modal__dialog">
                        <h3>Clear cart?</h3>
                        <p>Are you sure you want to remove all items from your cart? This action cannot be undone.</p>
                        <div className="confirm-modal__actions">
                            <button className="cart-item__btn" onClick={() => setConfirmOpen(false)}>Cancel</button>
                            <button className="cart-item__btn cart-item__btn--danger" onClick={() => { clearCart(); setConfirmOpen(false); }}>Clear cart</button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default CartPage;
