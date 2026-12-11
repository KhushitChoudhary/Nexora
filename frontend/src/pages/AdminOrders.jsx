import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../services/api";
import "./AdminOrders.css";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const data = await getAllOrders();
            setOrders(data.orders || []);
        } catch (error) {
            alert(error.response?.data?.message || "Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (id, status) => {
        try {
            await updateOrderStatus(id, status);
            await fetchOrders();
            alert("Order status updated");
        } catch (error) {
            alert(error.response?.data?.message || "Update failed");
        }
    };

    if (loading) return <h2>Loading orders...</h2>;

    return (
        <div className="admin-orders">
            <h1>Manage Orders</h1>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map(order => (
                    <div className="admin-order-card" key={order._id}>
                        <h3>Order #{order._id.slice(-6)}</h3>

                        <p>Customer: {order.user?.name || "Unknown"}</p>
                        <p>Email: {order.user?.email || "N/A"}</p>
                        <p>Total: ₹{order.totalAmount}</p>
                        <p>
                            Date: {new Date(order.createdAt).toLocaleDateString()}
                        </p>

                        <div className="admin-order-products">
                            {order.items.map((item, index) => (
                                <p key={item._id || index}>
                                    {item.product?.name || "Product"} × {item.quantity}
                                </p>
                            ))}
                        </div>

                        <label>Order Status: </label>

                        <select
                            value={order.status}
                            onChange={(e) =>
                                handleStatusChange(order._id, e.target.value)
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                ))
            )}
        </div>
    );
}

export default AdminOrders;