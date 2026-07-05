import { useState, useEffect } from "react";
import axios from "axios";
import Card from "../Card/Card";
import { Link } from "react-router-dom";

const CategoryComponent = ({ limit = 0, category = '' }) => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setProducts([]);
        setIsLoading(true);
        axios.get(
            limit > 0
                ? `https://fakestoreapi.com/products/category/${category}?limit=${limit}`
                : `https://fakestoreapi.com/products/category/${category}`
        )
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.error("Error fetching products:", error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [category, limit]);

    return (
  
        <section>
            <div className="container">
                <h2>
                    <Link to={`/category/${category}`}>{category}</Link>
                </h2>
                
                {isLoading ? (
                    <div className="preloader-wrapper" style={{display: 'flex', justifyContent: 'center', padding: '2rem'}}>
                        <div className="spinner" style={{
                            width: '40px', 
                            height: '40px', 
                            border: '4px solid rgba(0,0,0,0.1)', 
                            borderLeftColor: '#667eea', 
                            borderRadius: '50%', 
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <style>
                            {`
                            @keyframes spin {
                                0% { transform: rotate(0deg); }
                                100% { transform: rotate(360deg); }
                            }
                            `}
                        </style>
                    </div>
                ) : (
                    <div className="row">
                        {products.map((product) => (
                            <div className="col-3" key={product.id}>
                                <Card product={product} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default CategoryComponent;
