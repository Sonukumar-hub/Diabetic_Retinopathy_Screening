import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';

import { ENV } from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import predictionRoutes from './routes/predictionRoutes.js';
import historyRoutes from './routes/historyRoutes.js';
import { apiLimiter } from './middleware/rateLimitMiddleware.js';
import { errorHandler } from './middleware/errorMiddleware.js';

const app = express();

// 1. Security Headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// 2. Dynamic CORS Configuration (Matches all local dev ports: 3000, 3001, 3002, 5173, etc.)
const localOriginRegex = /^http:\/\/(localhost|127\.0\.0\.1):(3000|3001|3002|3003|5173|5174)$/;

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow non-browser requests (Postman, curl) or matched dev origins
      if (!origin || localOriginRegex.test(origin) || origin === ENV.CLIENT_ORIGIN) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 3. Body Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Static Directories
app.use('/uploads', express.static(path.resolve('uploads')));
app.use('/results', express.static(path.resolve('results')));

// 5. Rate Limiting
app.use('/api', apiLimiter);

// 6. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/predict', predictionRoutes);
app.use('/api/history', historyRoutes);

// 7. Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// 8. 404 Route Not Found
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// 9. Centralized Error Handling
app.use(errorHandler);

export default app;