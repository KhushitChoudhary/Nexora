import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMyOrders } from "../services/api";
import "./OrderTracking.css";

const steps = ["Pending", "Processing", "Shipped", "Delivered"];

function OrderTracking() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await getMyOrders();
                const foundOrder = data.orders.find(
                    (item) => item._id === id
                );
                setOrder(foundOrder || null);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) return <h2>Loading order...</h2>;

    if (!order) return <h2>Order not found</h2>;

    const currentStep = steps.indexOf(order.status);

    return (
        <div className="tracking-container">
            <h1>Track Your Order</h1>

            <p>Order ID: {order._id}</p>
            <p>Status: <strong>{order.status}</strong></p>

            {order.status === "Cancelled" ? (
                <p className="cancelled-status">This order has been cancelled.</p>
            ) : (
                <div className="tracking-timeline">
                    {steps.map((step, index) => (
                        <div
                            key={step}
                            className={`tracking-step ${
                                currentStep >= index ? "completed" : ""
                            }`}
                        >
                            <div className="tracking-circle">
                                {currentStep >= index ? "✓" : index + 1}
                            </div>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="tracking-info">
                <h3>Order Summary</h3>

                {order.items.map((item, index) => (
                    <p key={item._id || index}>
                        {item.product?.name || "Product"} × {item.quantity}
                    </p>
                ))}

                <h3>Total: ₹{order.totalAmount}</h3>
            </div>
        </div>
    );
}

export default OrderTracking;
