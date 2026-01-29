// Load environment variables from .env file
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Import payment routes
const paymentRoutes = require("./routes/payment");


const app = express();


app.use(cors());


app.use(express.json());


app.use(express.static("public"));


app.use("/api/payments", paymentRoutes);


app.get("/", (req, res) => {
  res.send("Stripe Payment Server is Running...");
});


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});
