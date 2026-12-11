
import { useState } from "react";
import { createPayment, checkPaymentStatus } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ cartItems, setCartItems }) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [paymentData, setPaymentData] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const orderData = {
        items: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
        },
      };

      const data = await createPayment(orderData);
      setPaymentData(data);
} catch (err) {
  console.log("PAYMENT ERROR:", err);
  console.log("SERVER RESPONSE:", err.response?.data);

  setError(
    err.response?.data?.message ||
    err.message ||
    "Unable to create payment"
  );
} finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = async () => {
    try {
      setChecking(true);
      setError("");

      const result = await checkPaymentStatus(paymentData.orderId);

      if (result.paymentStatus === "Paid") {
        setCartItems([]);
        localStorage.removeItem("nexora-cart");

        navigate("/order-success", {
          state: { order: result.order },
        });
      } else if (result.paymentStatus === "Failed") {
        setError("Payment failed. Please try again.");
      } else {
        setError("Payment is still pending. Please check again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to verify payment"
      );
    } finally {
      setChecking(false);
    }
  };

  if (!cartItems.length && !paymentData) {
    return <h2>Your cart is empty!</h2>;
  }

  const intents = paymentData?.payment?.intents || {};

  const apps = [
    { name: "Google Pay", key: "gpay" },
    { name: "PhonePe", key: "phonepe" },
    { name: "Paytm", key: "paytm" },
    { name: "BHIM", key: "bhim" },
    { name: "Amazon Pay", key: "amazonpay" },
  ];

  return (
    <section className="checkout-section">
      <h1>Checkout</h1>

      {!paymentData ? (
        <div className="checkout-container">
          <form onSubmit={handleSubmit}>
            <h2>Delivery Details</h2>

            <input
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Mobile Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <input
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />

            <input
              name="pincode"
              placeholder="PIN Code"
              value={formData.pincode}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Creating Payment..." : `Pay ₹${total}`}
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <p key={item._id}>
                {item.name} × {item.quantity} — ₹
                {item.price * item.quantity}
              </p>
            ))}

            <h3>Total: ₹{total}</h3>
          </div>
        </div>
      ) : (
        <div className="payment-box">
          <h2>Complete Your UPI Payment</h2>

          <p>
            Order ID: {paymentData.orderId}
          </p>

          <h3>Amount: ₹{total}</h3>

          {paymentData.payment.qr_code && (
            <div className="payment-qr">
              <img
                src={
                  paymentData.payment.qr_code.startsWith("data:")
                    ? paymentData.payment.qr_code
                    : `data:image/png;base64,${paymentData.payment.qr_code}`
                }
                alt="UPI Payment QR Code"
                width="230"
              />
              <p>Scan this QR code using your UPI app.</p>
            </div>
          )}

          <h3>Pay using UPI apps</h3>

          <div className="upi-apps">
            {apps.map((app) =>
              intents[app.key] ? (
                <a
                  key={app.key}
                  href={intents[app.key]}
                  className="upi-app-button"
                >
                  {app.name}
                </a>
              ) : null
            )}
          </div>

          {paymentData.payment.payment_link && (
            <a
              href={paymentData.payment.payment_link}
              className="upi-main-link"
            >
              Open UPI Payment Link
            </a>
          )}

          <button
            type="button"
            onClick={handleVerifyPayment}
            disabled={checking}
          >
            {checking
              ? "Checking..."
              : "I Have Paid – Verify Payment"}
          </button>

          <p className="payment-note">
            Your order will be confirmed after payment verification.
          </p>
        </div>
      )}

      {error && <p className="error-message">{error}</p>}
    </section>
  );
}

export default Checkout;
