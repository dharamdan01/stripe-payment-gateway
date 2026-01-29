# 💳 Stripe Payment Gateway Integration

### **Secure, Production-Ready Payment Processing System**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

[Live Demo](#) • [Documentation](#-table-of-contents) • [Report Bug](https://github.com/dharamdan01/stripe-payment-gateway/issues) • [Request Feature](https://github.com/dharamdan01/stripe-payment-gateway/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Security Features](#-security-features)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Overview

A **full-stack payment integration system** built with modern web technologies, implementing Stripe's PaymentIntents API for secure, PCI-compliant transaction processing. This project demonstrates enterprise-level practices including webhook event handling, signature verification, and asynchronous payment confirmation.

### **Why This Project?**

- ✅ Implements **industry-standard security practices** for payment processing
- ✅ Showcases **RESTful API design** and **MVC architecture**
- ✅ Demonstrates **real-time event handling** with Stripe Webhooks
- ✅ Features **modern UI/UX** with glassmorphism design principles
- ✅ Production-ready with **error handling** and **environment configuration**

---

## ✨ Key Features

### **Backend Capabilities**

- 🔐 **Secure Payment Intent Creation** - Server-side transaction initialization with Stripe SDK
- 🔔 **Webhook Event Handling** - Real-time payment status updates with cryptographic signature verification
- 🛡️ **Environment-Based Configuration** - Secure credential management using environment variables
- 🌐 **CORS-Enabled API** - Ready for integration with any frontend framework
- 📝 **Comprehensive Logging** - Request/response tracking for debugging and monitoring

### **Frontend Experience**

- 🎨 **Modern Glassmorphism UI** - Contemporary design with backdrop filters and smooth animations
- 📱 **Fully Responsive** - Mobile-first design approach for all device sizes
- ⚡ **Asynchronous Processing** - Non-blocking payment flow with loading states
- 🎯 **User-Friendly Feedback** - Clear success/error messaging and status indicators

### **Developer Experience**

- 🔄 **Hot Reload** - Nodemon integration for rapid development
- 📂 **Modular Architecture** - Clean separation of concerns (MVC pattern)
- 🧪 **Easy Testing** - Webhook testing support with Stripe CLI
- 📚 **Well-Documented** - Comprehensive code comments and API documentation

---

## 🛠️ Tech Stack

### **Backend**
- **Runtime:** Node.js (v14+)
- **Framework:** Express.js 4.x
- **Payment Processing:** Stripe SDK v11+
- **Environment Management:** dotenv

### **Frontend**
- **Markup:** HTML5
- **Styling:** CSS3 (Glassmorphism, Flexbox, Grid)
- **Scripting:** Vanilla JavaScript (ES6+)
- **Design:** Responsive, Mobile-First Approach

### **Development Tools**
- **Process Manager:** Nodemon
- **Version Control:** Git
- **Package Manager:** npm

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       Client Browser                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Frontend (HTML/CSS/JS)                             │   │
│  │  • Payment Form                                     │   │
│  │  • Stripe.js Integration                            │   │
│  │  • Real-time Validation                             │   │
│  └──────────────────┬──────────────────────────────────┘   │
└─────────────────────┼──────────────────────────────────────┘
                      │
                      │ HTTPS
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express Server (Node.js)                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes Layer                                        │  │
│  │  • /api/create-payment-intent                        │  │
│  │  • /api/webhook                                      │  │
│  └───────────────────┬──────────────────────────────────┘  │
│                      ▼                                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers Layer                                   │  │
│  │  • Payment Logic                                     │  │
│  │  • Webhook Handler                                   │  │
│  └───────────────────┬──────────────────────────────────┘  │
│                      ▼                                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Config Layer                                        │  │
│  │  • Stripe SDK Initialization                         │  │
│  │  • Environment Variables                             │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────┼──────────────────────────────────────┘
                      │
                      │ Stripe API
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Stripe Platform                           │
│  • Payment Processing                                        │
│  • Event Management                                          │
│  • Webhook Delivery                                          │
└─────────────────────────────────────────────────────────────┘
```

### **Project Structure**

```
stripe-payment-gateway/
│
├── config/
│   └── stripe.js              # Stripe SDK configuration
│
├── controllers/
│   ├── paymentController.js   # Payment Intent logic
│   └── webhookController.js   # Webhook event handlers
│
├── routes/
│   ├── paymentRoutes.js       # Payment API endpoints
│   └── webhookRoutes.js       # Webhook endpoints
│
├── public/
│   ├── index.html             # Payment form UI
│   ├── styles.css             # Glassmorphism styles
│   └── script.js              # Client-side logic
│
├── .env.example               # Environment template
├── .gitignore                 # Git exclusions
├── package.json               # Dependencies & scripts
├── server.js                  # Application entry point
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started

### **Prerequisites**

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- Stripe Account ([Sign up here](https://stripe.com))
- Stripe CLI (for webhook testing - optional)

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/dharamdan01/stripe-payment-gateway.git
   cd stripe-payment-gateway
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Stripe API Keys (Get from: https://dashboard.stripe.com/apikeys)
   STRIPE_SECRET_KEY=sk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   
   # Server Configuration
   PORT=8000
   NODE_ENV=development
   ```

4. **Update frontend configuration**
   
   In `public/script.js`, replace the placeholder with your Stripe Publishable Key:
   ```javascript
   const stripe = Stripe('pk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxx');
   ```

5. **Start the application**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### **Webhook Testing (Optional)**

To test webhooks locally with Stripe CLI:

```bash
# Install Stripe CLI
# https://stripe.com/docs/stripe-cli

# Login to Stripe
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:8000/api/webhook

# Copy the webhook signing secret to your .env file
```

---

## 📡 API Documentation

### **Create Payment Intent**

**Endpoint:** `POST /api/create-payment-intent`

**Description:** Creates a new PaymentIntent on Stripe's servers

**Request Body:**
```json
{
  "amount": 5000,
  "currency": "usd"
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxxxxxxxxxxxx_secret_yyyyyyyyyyyy"
}
```

**Status Codes:**
- `200 OK` - PaymentIntent created successfully
- `400 Bad Request` - Invalid request parameters
- `500 Internal Server Error` - Server-side error

---

### **Webhook Handler**

**Endpoint:** `POST /api/webhook`

**Description:** Receives and processes Stripe webhook events

**Supported Events:**
- `payment_intent.succeeded` - Payment completed successfully
- `payment_intent.payment_failed` - Payment failed

**Headers Required:**
- `stripe-signature` - Webhook signature for verification

**Response:**
```json
{
  "received": true
}
```

---

## 🔒 Security Features

This project implements multiple layers of security to ensure safe payment processing:

### **API Security**
- ✅ **Environment Variable Protection** - Sensitive keys never exposed in code
- ✅ **CORS Configuration** - Controlled cross-origin resource sharing
- ✅ **Webhook Signature Verification** - Cryptographic validation of Stripe events
- ✅ **HTTPS Enforcement** - SSL/TLS encryption in production

### **Payment Security**
- ✅ **PCI DSS Compliance** - Card data never touches your server (handled by Stripe.js)
- ✅ **Server-Side Validation** - All payment parameters validated before processing
- ✅ **Idempotency Keys** - Prevention of duplicate charges
- ✅ **3D Secure Support** - Ready for Strong Customer Authentication (SCA)

### **Best Practices**
- ✅ **Error Handling** - Comprehensive try-catch blocks with user-friendly messages
- ✅ **Logging** - Payment events tracked for audit trails
- ✅ **Rate Limiting** - Protection against abuse (recommended for production)

---

## 📸 Screenshots

### Payment Form
*Modern glassmorphism design with real-time validation*

### Success Confirmation
*Clear feedback after successful payment processing*

### Error Handling
*User-friendly error messages with actionable guidance*

---

## 🗺️ Roadmap

- [ ] **Payment Method Management** - Save cards for future use
- [ ] **Subscription Support** - Recurring billing implementation
- [ ] **Multi-Currency Support** - Dynamic currency conversion
- [ ] **Payment Analytics Dashboard** - Real-time transaction monitoring
- [ ] **Email Receipts** - Automated confirmation emails
- [ ] **Refund API** - Programmatic refund processing
- [ ] **Unit Tests** - Jest/Mocha test coverage
- [ ] **Docker Support** - Containerization for easy deployment
- [ ] **Database Integration** - Transaction history storage
- [ ] **Admin Panel** - Payment management interface

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Contact

**Dharam Dan**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/dharam-dan-2584bb258/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dharamdan01)

**Project Link:** [https://github.com/dharamdan01/stripe-payment-gateway](https://github.com/dharamdan01/stripe-payment-gateway)

---


### ⭐ If you found this helpful, please consider giving it a star!

**Built with ❤️ using Node.js and Stripe**


