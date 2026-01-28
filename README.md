# Trimly - Ultra Premium URL Shortener

Trimly is a high-performance, aesthetically pleasing URL shortener built with the MERN stack. It features a modern SaaS UI, glassmorphism, and real-time analytics.

## 🚀 Features
- **Instant Shortening**: Fast unique code generation using NanoID.
- **Custom Aliases**: Choose your own short link names.
- **Link Expiration**: Set dates for links to automatically expire.
- **Toggle Links**: Enable or disable links anytime.
- **QR Codes**: Automatic premium QR code generation.
- **Analytics**: Track total clicks and creation metadata.
- **Dark/Light Mode**: Premium visual experience in both modes.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), NanoID, Helmet, CORS, Rate-limiting.

## 🏁 Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Setup Backend
```bash
cd backend
npm install
# Create .env file (already provided)
npm start
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📂 Folder Structure
```text
Trimly/
├── backend/
│   ├── controllers/   # Route logic
│   ├── models/        # Database schema
│   ├── routes/        # API endpoints
│   ├── server.js      # Entry point
│   └── .env           # Configuration
└── frontend/
    ├── src/
    │   ├── components/# Reusable UI
    │   ├── App.jsx    # Main layout
    │   └── index.css  # Global styles
    └── tailwind.config.js
```

## 📜 API Documentation
- `POST /api/shorten`: Shorten a URL. Body: `{ originalUrl, customAlias?, expiresAt? }`
- `GET /api/stats/:shortCode`: Get click counts and metadata.
- `PATCH /api/disable/:shortCode`: Toggle active status.
- `GET /:shortCode`: Redirect to the original URL.

## 🎨 UI Description
- **Stripe-style Navbar**: Glassmorphism with a clean logo.
- **Animated Hero**: Pulsing background blobs and smooth input transitions.
- **Glass Cards**: Modern dashboard feel for result displays.
- **Interactive Modals**: Seamless analytics view with Framer Motion.

---
Built with 🔥 by Antigravity
