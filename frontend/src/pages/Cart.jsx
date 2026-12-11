import "./Cart.css";

function Cart({ cartItems, updateQuantity, removeFromCart }) {

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-section">

            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <h3>Your cart is empty!</h3>
            ) : (
                <>
                    <div className="cart-items">

                        {cartItems.map((item) => (
                            <div className="cart-item" key={item._id}>

                                <img src={item.image} alt={item.name} />

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p>₹{item.price.toLocaleString("en-IN")}</p>

                                    <div className="quantity-control">
                                        <button
                                            onClick={() =>
                                                updateQuantity(item._id, -1)
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(item._id, 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item._id)
                                        }
                                    >
                                        Remove
                                    </button>
                                </div>

                                <h3>
                                    ₹{item.price * item.quantity}
                                </h3>

                            </div>
                        ))}

                    </div>

                    <div className="cart-total">
                        <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
                        
                        <button onClick={() => window.location.href = "/checkout"}>
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}

        </section>
    );
}

export default Cart;