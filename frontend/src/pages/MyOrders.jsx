import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/api";
import "./MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getMyOrders();
                setOrders(data.orders || []);
            } catch (error) {
                setError(
                    error.response?.data?.message || "Failed to load orders"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return <h2>Loading orders...</h2>;
    if (error) return <p>{error}</p>;

    return (
        <div className="my-orders">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p>You haven't placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order._id}>
                        <div className="order-header">
                            <h3>Order #{order._id.slice(-6)}</h3>
                            <span>{order.status}</span>
                        </div>

                        <p>
                            Date: {new Date(order.createdAt).toLocaleDateString()}
                        </p>

                        <div className="order-products">
                            {order.items.map((item, index) => (
                                <div key={item._id || index}>
                                    {item.product?.name || "Product"} × {item.quantity}
                                </div>
                            ))}
                        </div>

                        <h3>Total: ₹{order.totalAmount}</h3>

                        <Link to={`/track-order/${order._id}`}>
                            Track Order
                        </Link>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyOrders;