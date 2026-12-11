import {ShoppingCart, Star} from "lucide-react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted }){
    return(
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-category">
                    {product.category}
                </span>
            </div>

            <div className="product-info">
                <h3>{product.name}</h3>

                <Link to={`/product/${product._id}`}>
                    View Details
                </Link>

                <div className="product-rating">
                    <Star size={16} fill="#f5a623" color= "#f5a623" />
                    <span>{product.rating}</span>
                </div>

                <div className="product-bottom">
                    <h4>₹{product.price.toLocaleString("en-IN")}</h4>

                    <button onClick={() => onAddToCart(product)}>
                        <ShoppingCart size={17} />
                        Add
                    </button>

                    <button 
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    >
                        {isWishlisted ? "❤️" : "🤍"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;