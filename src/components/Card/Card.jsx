import './card.scss';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/store';
import { toast } from 'react-toastify';

const truncate = (text = '', max = 140) => {
    if (typeof text !== 'string') return '';
    if (text.length <= max) return text;
    const trimmed = text.slice(0, max);
    // try not to cut a word in half
    const clean = trimmed.replace(/\s+\S*$/, '');
    return clean + '...';
}

const Card = ({ product }) => {
    const addCart = useCartStore((state) => state.addCart);
    const shortDescription = truncate(product.description, 140);

    const handleBuy = () => {
        addCart(product);
        toast.success(`"${product.title}" added to cart!`);
    };

    return (
        <div className='card'>
            <img src={product.image} alt={product.title} className="card__img" />
            <h4 className="card__title">
                <Link to={`/product/${product.id}`} className="card__link">{product.title}</Link>
            </h4>
            <p className="card__description" title={product.description}>
                <Link to={`/product/${product.id}`} className="card__link">{shortDescription}</Link>
            </p>
            <p className="card__category">{product.category}</p>

            <p className="card__price">${product.price}</p>
            <button className="card__btn" onClick={handleBuy}>buy</button>
        </div>
    );
}

export default Card;
