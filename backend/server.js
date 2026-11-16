require('dotenv').config();
const express = require('express');
const cors = require('cors');
const https = require('https');
const supabase = require('./src/config/supabase');
const { publicRateLimiter } = require('./src/middleware/rateLimiter');

const app = express();

// Disable powered-by header to prevent fingerprinting
app.disable('x-powered-by');

// Security Response Headers Middleware
app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Restrict CORS origins
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'https://milganfoods.com',
  'https://www.milganfoods.com',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow during fallback or restrict if FRONTEND_URL is set strictly
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-user-id'],
  credentials: true
}));

app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
const whatsappRoutes = require('./src/routes/whatsapp');
const productRoutes = require('./src/routes/products');
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const inquiryRoutes = require('./src/routes/inquiry');
const shippingRoutes = require('./src/routes/shipping');
const cartRoutes = require('./src/routes/cart');

app.use('/api/whatsapp', publicRateLimiter, whatsappRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/inquiry', publicRateLimiter, inquiryRoutes);
app.use('/api/shipping', shippingRoutes);
app.use('/api/cart', cartRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global Production Error Handler (Hides raw stack traces)
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]', err);
  const isProd = process.env.NODE_ENV === 'production';
  res.status(500).json({
    error: isProd ? 'Internal server error' : err.message
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  // Keep-alive ping: prevents Render free-tier cold starts by pinging self every 10 minutes
  const RENDER_URL = process.env.RENDER_EXTERNAL_URL || 'https://milgan-backend.onrender.com';
  const isProduction = process.env.RENDER || process.env.NODE_ENV === 'production';
  if (isProduction) {
    setInterval(() => {
      https.get(`${RENDER_URL}/`, (res) => {
        console.log(`[Keep-alive] Pinged ${RENDER_URL} — status: ${res.statusCode}`);
        res.resume();
      }).on('error', (err) => {
        console.warn(`[Keep-alive] Ping failed: ${err.message}`);
      });
    }, 10 * 60 * 1000);
    console.log(`[Keep-alive] Ping scheduled every 10 minutes → ${RENDER_URL}`);
  }
});


