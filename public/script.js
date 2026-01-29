const stripe = Stripe("pk_test_your_key");
const payBtn = document.getElementById("payBtn");

payBtn.addEventListener("click", async () => {
  // UI feedback
  payBtn.disabled = true;
  payBtn.textContent = "Processing...";

  try {
    const response = await fetch("/api/payments/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 5000 })
    });

    const { clientSecret } = await response.json();

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: { token: "tok_visa" } 
      }
    });

    if (result.error) {
      alert("Payment Error: " + result.error.message);
    } else {
      alert("Success! Payment confirmed.");
    }
  } catch (err) {
    console.error(err.message);
    alert("Connection error.");
  } finally {
    payBtn.disabled = false;
    payBtn.textContent = "Pay $50";
  }
});