import './product.scss';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCartStore } from '../../store/store';

const ProductPage = () => {
    const [product, setProduct] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const addCart = useCartStore((state) => state.addCart);

    useEffect(() => {
        setProduct(null);
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then(({ data }) => setProduct(data))
            .catch(() => setProduct(null));
    }, [id]);

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <main className="product-page">
            <div className="container">
                <div className="product__nav">
                    <button className="product__back-btn" onClick={handleBack}>
                        ← Back
                    </button>
                </div>

                {product ? (
                    <section className="product">
                        <div className="product__inner">
                            <div className="product__media">
                                <div className="product__image-wrap">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="product__image"
                                    />
                                </div>
                            </div>

                            <div className="product__content">
                                <span className="product__category">{product.category}</span>
                                <h1 className="product__title">{product.title}</h1>
                                <p className="product__price">${product.price.toFixed(2)}</p>

                                <div className="product__meta">
                                    <span className="product__rating">
                                        {product.rating?.rate ?? '-'} ⭐
                                    </span>
                                    <span className="product__reviews">
                                        ({product.rating?.count ?? 0} reviews)
                                    </span>
                                </div>

                                <p className="product__description">{product.description}</p>

                                <button className="product__btn" onClick={() => addCart(product)}>
                                    Add to cart
                                </button>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="product product--loading">
                        <div className="product__loading">Loading product details...</div>
                    </section>
                )}
            </div>
        </main>
    );
};

export default ProductPage;
