import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import contactRoutes from './routes/contact.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Jay Naik Portfolio API',
    version: '1.0.0',
    endpoints: {
      contact: '/api/contact'
    }
  });
});

app.use('/api/contact', contactRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   Jay Naik Portfolio API Server                               ║
║                                                               ║
║   Server running in ${process.env.NODE_ENV || 'development'} mode                         ║
║   Port: ${PORT}                                                  ║
║                                                               ║
║   API Endpoints:                                              ║
║   • GET  /api/contact     - Get all messages                  ║
║   • POST /api/contact     - Submit contact form               ║
║   • GET  /api/contact/:id - Get single message                ║
║   • PATCH /api/contact/:id - Mark as read                     ║
║   • DELETE /api/contact/:id - Delete message                  ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
