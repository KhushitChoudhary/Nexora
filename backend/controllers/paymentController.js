const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const smepay = require("../config/smepay");
const User = require("../models/userModel");

const isPaidStatus = (status) =>
  status === "SUCCESS" || status === "TEST_SUCCESS";

async function verifyAndUpdateOrder(reference) {
  const order = await Order.findOne({
    paymentReference: reference,
  });

  if (!order) {
    throw new Error("Order not found");
  }

  const result = await smepay.payment.getStatus({
    external_reference_id: reference,
  });

  const paid =
    result.payment_status === "SUCCESS" ||
    result.payment_status === "TEST_SUCCESS";

  if (paid) {
    // Provider amount must match our database order amount
    const paidAmount = Number(result.amount);

    if (
      !Number.isFinite(paidAmount) ||
      Math.abs(paidAmount - order.totalAmount) > 0.001
    ) {
      throw new Error("Payment amount mismatch");
    }

    if (order.paymentStatus !== "Paid") {
      order.paymentStatus = "Paid";
      order.paymentUTR = result.utr || "";
      await order.save();
    }
  } else if (
    result.payment_status === "FAILED" ||
    result.payment_status === "TEST_FAILED"
  ) {
    order.paymentStatus = "Failed";
    await order.save();
  }

  return order;
}

// Create payment
exports.createPayment = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items?.length || !shippingAddress) {
      return res.status(400).json({
        message: "Items and shipping address are required",
      });
    }

    // User ko loop ke bahar fetch karo
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          message: "Invalid quantity",
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `${product.name} is out of stock`,
        });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
      });
    }

    // Create pending order
    const order = await Order.create({
      user: userId,
      items: orderItems,
      totalAmount,
      shippingAddress,
      paymentMethod: "UPI",
      paymentStatus: "Pending",
      status: "Pending",
    });

    const reference = `NEX-${order._id}`;

    order.paymentReference = reference;
    await order.save();

    // Create SMEPay payment
    const paymentOrder = await smepay.payment.create({
      amount: totalAmount.toFixed(2),
      order_id: reference,
      callback_url: process.env.SMEPAY_CALLBACK_URL,
      customer_details: {
        name: shippingAddress.name,
        email: user.email,
        mobile: shippingAddress.phone,
      },
    });

    if (!paymentOrder.payment_url) {
  throw new Error("SMEPay payment URL not received");
}

return res.status(201).json({
  success: true,
  orderId: order._id,
  payment: {
    payment_link: paymentOrder.payment_url,
    qr_code: null,
    intents: {},
  },
});

  } catch (error) {
    console.error("Payment creation error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to create payment",
    });
  }
};


// Check payment status
exports.checkPaymentStatus = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (!order.paymentReference) {
      return res.status(400).json({
        success: false,
        message: "Payment reference not found",
      });
    }

    // Always verify payment directly with SMEPay
    const updatedOrder = await verifyAndUpdateOrder(
      order.paymentReference
    );

    return res.json({
      success: true,
      paymentStatus: updatedOrder.paymentStatus,
      order: updatedOrder,
    });

  } catch (error) {
    console.error("Payment verification error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// SMEPay webhook callback
exports.smePayCallback = async (req, res) => {
  try {
    const reference = req.body.ref_id;

    if (!reference) {
      return res.status(400).json({
        message: "Missing payment reference",
      });
    }

    // Treat webhook only as a notification.
    // Confirm the actual status directly with SMEPay.
    await verifyAndUpdateOrder(reference);

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("SMEPay callback error:", error.message);

    return res.status(500).json({
      success: false,
    });
  }
};