const express = require("express");
const router = express.Router();

const {
  createPayment,
  checkPaymentStatus,
  smePayCallback,
} = require("../controllers/paymentController");

const { protect, adminOnly } = require("../middleware/authMiddleware");
const orderModel = require("../models/orderModel");


// //Create order
// router.post("/", protect, async (req, res) => {
//     try {
//         const { items, shippingAddress } = req.body;

//         if (!items || items.length === 0 || !shippingAddress) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Order details are required"
//             });
//         }

//         let totalAmount = 0;
//         const orderItems = [];

//         for (const item of items) {
//             const product = await productModel.findById(item.product);

//             if (!product) {
//                 return res.status(404).json({
//                     success: false,
//                     message: "Product not found"
//                 });
//             }

//             if (!Number.isInteger(item.quantity) || item.quantity < 1) {
//                 return res.status(400).json({
//                     success: false,
//                     message: "Invalid product quantity"
//                 });
//             }

//             if (product.stock < item.quantity) {
//                 return res.status(400).json({
//                     success: false,
//                     message: `${product.name} is out of stock`
//                 });
//             }

//             totalAmount += product.price * item.quantity;

//             orderItems.push({
//                 product: product._id,
//                 quantity: item.quantity
//             });
//         }

//         const order = await orderModel.create({
//             user: req.user.id,
//             items: orderItems,
//             totalAmount,
//             shippingAddress
//         });

//         res.status(201).json({
//             success: true,
//             message: "Order placed successfully!",
//             order
//         });

//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// });


// GET logged-in user's orders
router.get("/my-orders", protect, async (req, res) => {
    try {
        const orders = await orderModel.find({
            user: req.user.id
        })
        .populate("items.product", "name image price")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});



// Get all orders (Admin)
router.get("/all-orders", protect, adminOnly, async (req, res) => {
    try {
        const orders = await orderModel.find()
            .populate("user", "name email")
            .populate("items.product", "name image price")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// Update order status (Admin)
router.put("/:id/status", protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const order = await orderModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});



// Public webhook: SMEPay calls this endpoint
router.post("/smepay-callback", smePayCallback);

// Protected payment routes
router.post("/create-payment", protect, createPayment);

router.get("/payment-status/:id", protect, checkPaymentStatus);

module.exports = router;