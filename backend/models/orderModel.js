
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    shippingAddress: {
        name: String,
        phone: String,
        address: String,
        city: String,
        pincode: String
    },

    // Delivery status
    status: {
        type: String,
        enum: [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ],
        default: "Pending"
    },

    // Payment details
    paymentMethod: {
    type: String,
    enum: ["SMEPay", "UPI", "Card", "Net Banking", "COD"],
    default: "UPI"
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending"
    },

    paymentReference: {
        type: String,
        unique: true,
        sparse: true
    },

    paymentTransactionId: {
        type: String,
        default: null
    },

    paymentUTR: {
        type: String,
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
