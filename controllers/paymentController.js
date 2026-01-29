const stripe = require("../config/stripe-gateway.js");


// CREATE PAYMENT INTENT
exports.createPaymentIntent = async (req, res) => {
  try {
    const { amount } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount, // Example: 5000 = $50
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });


    res.json({
      clientSecret: paymentIntent.client_secret,
    });

  } catch (error) {
    console.log("Error: ", error.message);
    res.status(500).json({ error: error.message });
  }
};


// STRIPE WEBHOOK HANDLER
exports.webhookHandler = (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    // Verify Stripe webhook signature
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }


  if (event.type === "payment_intent.succeeded") {
    console.log("✅ Payment Successful:", event.data.object.id);
  }


  if (event.type === "payment_intent.payment_failed") {
    console.log("❌ Payment Failed");
  }

  res.json({ received: true });
};
