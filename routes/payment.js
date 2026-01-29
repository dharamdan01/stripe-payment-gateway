const express = require("express");
const router = express.Router();

// Import controller functions
const {
  createPaymentIntent,
  webhookHandler
} = require("../controllers/paymentController.js");

// Route to create payment
router.post("/create-payment-intent", createPaymentIntent);

// Stripe webhook must use raw data
router.post("/webhook", express.raw({ type: "application/json" }), webhookHandler);

module.exports = router;
