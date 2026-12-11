import { useLocation, Link } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
    const location = useLocation();

    const order = location.state?.order;

    if (!order) {
        return (
            <div className="order-success">
                <h2>No order details found!</h2>
                <Link to="/">Continue Shopping</Link>
            </div>
        );
    }

    const address = order.shippingAddress;

    return (
        <div className="order-success">
            <div className="success-icon">✓</div>

            <h1>Order Placed Successfully!</h1>

            <p>Thank you for shopping with Nexora.</p>

            <div className="delivery-details">
                <h3>Delivery Details</h3>

                <p><strong>Name:</strong> {address.name}</p>
                <p><strong>Phone:</strong> {address.phone}</p>
                <p><strong>Address:</strong> {address.address}, {address.city}</p>
                <p><strong>PIN Code:</strong> {address.pincode}</p>
            </div>

            <h2>
                Order Total: ₹{order.totalAmount.toLocaleString("en-IN")}
            </h2>

            <p>
                <strong>Order ID:</strong> {order._id}
            </p>

            <p>
                <strong>Status:</strong> {order.status}
            </p>

            <Link to="/" className="continue-btn">
                Continue Shopping
            </Link>
        </div>
    );
}

export default OrderSuccess;
