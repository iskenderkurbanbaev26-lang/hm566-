import { useCategoryStore } from "../../store/store";
import { Link, useLocation } from "react-router-dom";
import './header.scss';

const Header = () => {
    const categories = useCategoryStore(s => s.categories);
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        // Кодируем путь так же как это делает Link
        const encodedPath = path.split('/').map(segment => encodeURIComponent(segment)).join('/');
        return location.pathname === encodedPath;
    };

    return (
        <header className="header">
            <div className="container header__container">
                <h2 className="header__logo">
                    <Link to={'/'}>shop</Link>
                </h2>

                <nav className="header__nav">
                    <Link className={`header__nav__link ${isActive('/') ? 'header__nav__link--active' : ''}`} to={'/'}>home</Link>
                    {
                        categories.map( item =>{
                            return <Link className={`header__nav__link ${isActive(`/category/${item}`) ? 'header__nav__link--active' : ''}`}
                            to={`/category/${item}`}
                            key={item}
                            >{item}</Link>
                        })
                    }
                  
                    <Link className={`header__nav__link ${isActive('/cart') ? 'header__nav__link--active' : ''}`} to={'/cart'}>cart</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
