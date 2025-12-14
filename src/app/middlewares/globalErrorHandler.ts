/* eslint-disable @typescript-eslint/no-unused-vars */
import { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import config from '../config';
import AppError from '../errors/AppError';

// Define the type for error sources to maintain consistency
export type TErrorSources = {
    path: string | number;
    message: string;
}[];

const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // Set default values for status code and message
    let statusCode = 500;
    let message = 'Something went wrong!';

    let errorSources: TErrorSources = [{
        path: '',
        message: 'Something went wrong',
    }];

    // Handle Zod Validation Errors
    if (err instanceof ZodError) {
        statusCode = 400;
        message = 'Validation Error';

        errorSources = err.issues.map((issue) => {
            return {
                // Extract the specific property/path causing the error
                path: issue.path[issue.path.length - 1] as string | number || '',
                message: issue.message,
            };
        });
    }
    // Handle AppError 
    else if (err instanceof AppError) {
        statusCode = err?.statusCode;
        message = err.message;
        errorSources = [{
            path: '',
            message: err?.message,
        }];
    }
    // Handle Generic Errors
    else if (err instanceof Error) {
        message = err.message;
        errorSources = [{
            path: '',
            message: err?.message,
        }];
    }

    // Send the final error response
    res.status(statusCode).json({
        success: false,
        message,
        errorSources,
        // Show stack trace only in development environment for debugging
        stack: config.node_env === 'development' ? err?.stack : null,
    });
};

export default globalErrorHandler;