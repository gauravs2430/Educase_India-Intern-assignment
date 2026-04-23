import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import yaml from 'yamljs';
import path from 'path';
import 'dotenv/config';

import authRoutes from './routes/auth';
import taskRoutes from './routes/tasks';

const app = express();
const port = process.env.PORT || 3010;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(helmet({
  crossOriginResourcePolicy: false,
  crossOriginOpenerPolicy: false,
  crossOriginEmbedderPolicy: false,
}));
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// Swagger Setup
try {
  const swaggerDocument = yaml.load(path.join(__dirname, '../swagger.yaml'));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  console.log('Swagger docs not found yet. Make sure swagger.yaml is in place.');
}

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running. Visit /api-docs for documentation.');
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
