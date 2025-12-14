/* eslint-disable @typescript-eslint/no-unused-vars */
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet'; // Import helmet
import globalErrorHandler from './app/middlewares/globalErrorHandler';
import { UserRoutes } from './app/modules/user/user.route';

const app: Application = express();

// Parsers
app.use(express.json());
app.use(cors());
app.use(helmet()); // Security headers

// Application routes
app.use('/api/v1/users', UserRoutes);

// Root route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// Not Found Route (404 handling)
app.use((req: Request, res: Response, next) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found"
  })
})

// Global Error Handler (Must be at the end)
app.use(globalErrorHandler);

export default app;