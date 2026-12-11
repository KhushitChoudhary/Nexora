import "./Navbar.css";
import { Link } from "react-router-dom";
import {
    Search,
    ShoppingBag,
    User,
    Heart
} from "lucide-react";

function Navbar({
    cartCount = 0,
    wishlistCount = 0,
    user,
    setUser
}) {
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <header className="navbar">

            <Link to="/" className="logo">
                NEXORA<span>.</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/categories">Categories</Link>
                <Link to="/about">About</Link>
            </nav>

            <div className="nav-actions">

                <button aria-label="Search">
                    <Search />
                </button>

                {user && (
                    <Link to="/wishlist" className="icon-link">
                       <Heart />
                       <span>{wishlistCount}</span>
                    </Link>
                )}

                <Link to={user ? "/profile" : "/login"} aria-label="Account">
                    <User />
                </Link>

                <Link to="/cart" className="cart-link">
                    <ShoppingBag />
                    <span>{cartCount}</span>
                </Link>

            </div>

            <div className="auth-actions">
                {user ? (
                    <>
                        <span className="welcome-user">
                            Hi, {user.name}
                        </span>

                        <Link to="/my-orders" className="my-orders-link">
                            My Orders
                        </Link>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="login-btn">
                            Login
                        </Link>

                        <Link to="/register" className="register-btn">
                            Register
                        </Link>
                        
                    </>
                )}
            </div>

        </header>
    );
}

export default Navbar;
