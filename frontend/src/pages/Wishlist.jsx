import { Link } from "react-router-dom";
import "./Wishlist.css";

function Wishlist({ wishlist, onToggleWishlist }) {
    return (
        <section className="products-section">
            <h1>My Wishlist ❤️</h1>

            {wishlist.length === 0 ? (
                <h3>Your wishlist is empty!</h3>
            ) : (
                <div className="products-grid">
                    {wishlist.map((product) => (
                        <div className="product-card" key={product._id}>
                            <img src={product.image} alt={product.name} />

                            <h3>{product.name}</h3>
                            <p>₹{product.price}</p>

                            <Link to={`/product/${product._id}`}>
                                View Details
                            </Link>

                            <button
                                onClick={() => onToggleWishlist(product)}
                            >
                                Remove ❤️
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Wishlist;