import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminRoute from "./components/AdminRoute";
import Profile from "./pages/Profile";
import ChangePassword from './pages/ChangePassword';
import MyOrders from "./pages/MyOrders";
import AdminOrders from "./pages/AdminOrders";
import OrderTracking from "./pages/OrderTracking";
import NotFound from "./pages/NotFound";
import Categories from "./pages/Categories";
import About from "./pages/About";

function App() {
    const [cartItems, setCartItems] = useState(() =>{
        const savedCart = localStorage.getItem("nexora-cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            "nexora-cart",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);


    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const handleAddToCart = (product, quantity = 1) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) => item._id === product._id
            );

            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...prevItems, { ...product, quantity }];
        });

        alert(`${product.name} added to cart!`);
    };

    const updateQuantity = (id, amount) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) =>
                    item._id === id
                        ? { ...item, quantity: item.quantity + amount }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeFromCart = (id) => {
        setCartItems((prevItems) =>
            prevItems.filter((item) => item._id !== id)
        );
    };

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    const [wishlist, setWishlist] = useState(() => {
        const saveWishlist = localStorage.getItem("nexora-wishlist");

        return saveWishlist ? JSON.parse(saveWishlist) : [];
    });

    const toggleWishlist = (product) => {
        setWishlist((prev) => {
            const exists = prev.some(
                (item) => item._id === product._id
            );

            if(exists) {
                return prev.filter(
                    (item) => item._id !== product._id
                );
            }

            return [...prev, product];
        });
    };

    useEffect(() => {
        localStorage.setItem(
            "nexora-wishlist",
            JSON.stringify(wishlist)
        );
    }, [wishlist]);


    return (
        <>
            <Navbar 
            user={user} setUser={setUser}
            cartCount={cartCount} 
            wishlistCount={wishlist.length}
            />

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Home />
                            <Products 
                            onAddToCart={handleAddToCart} 
                            onToggleWishlist={toggleWishlist}
                            wishlist={wishlist}
                            />
                        </>
                    }
                />

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetails onAddToCart={handleAddToCart} />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cartItems={cartItems}
                            updateQuantity={updateQuantity}
                            removeFromCart={removeFromCart}
                        />
                    }
                />

                <Route
                path="/checkout"
                element={<Checkout cartItems={cartItems} setCartItems= {setCartItems} />}
                />

                <Route 
                path="/order-success"
                element = {<OrderSuccess />}
                />

                <Route 
                path="/wishlist"
                element = {
                    user ? (
                    <Wishlist
                       wishlist={wishlist}
                       onToggleWishlist={toggleWishlist}
                    />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
                />


                <Route path="/admin" element={ <AdminRoute user={user}>
                    <AdminDashboard />
                </AdminRoute> } />
                
                <Route path="/login" element={<Login setUser = {setUser} />} />

                <Route path="/register" element={<Register />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/change-password" element={<ChangePassword />} />

                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="/track-order/:id" element={<OrderTracking />} />

                <Route path="*" element={ <NotFound /> } />

                <Route path="/shop" element={<Products />} />

                <Route path="/categories" element={<Categories />} />

                <Route path="/about" element={<About />} />


                <Route path="/admin/orders" element={<AdminRoute user={user}><AdminOrders /></AdminRoute>
                
    }
/>

            </Routes>
        </>
    );
}

export default App;