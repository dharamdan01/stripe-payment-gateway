// Import Stripe library
const Stripe = require("stripe");

// Create Stripe instance using secret key
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Export Stripe to use in other files
module.exports = stripe;
