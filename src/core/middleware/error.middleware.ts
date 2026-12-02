import type { NextFunction, Request, Response } from "express";
import multer from 'multer';
import StatusCode from "../enums/status-codes";
import { ErrorCode, getErrorMessage } from '../domain/constants/errorMessages';
import { AppError } from '../errors/app-error';

export interface ICustomError extends Error {
    statusCode?: number;
}

function isMongooseValidationError(
    error: ICustomError,
): error is ICustomError & { name: 'ValidationError'; errors: Record<string, { message: string }> } {
    return error instanceof Error
        && error.name === 'ValidationError'
        && 'errors' in error
        && typeof error.errors === 'object'
        && error.errors !== null;
}

function isMongooseCastError(error: ICustomError): error is ICustomError & { name: 'CastError' } {
    return error instanceof Error && error.name === 'CastError';
}

function isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object'
        && error !== null
        && 'code' in error
        && error.code === 11000;
}

function getBodyParserErrorType(error: unknown): string | undefined {
    if (error instanceof Error && 'type' in error && typeof error.type === 'string') {
        return error.type;
    }
    return undefined;
}

export const errorHandler = (error: ICustomError, req: Request, res: Response, _next: NextFunction): void => {
    if (res.headersSent) {
        _next(error);
        return;
    }

    if (error instanceof multer.MulterError) {
        const isTooLarge = error.code === 'LIMIT_FILE_SIZE';
        const code = isTooLarge ? ErrorCode.FILE_TOO_LARGE : ErrorCode.INVALID_UPLOAD;
        const appError = new AppError(
            isTooLarge ? StatusCode.PAYLOAD_TOO_LARGE : StatusCode.BAD_REQUEST,
            getErrorMessage(code),
            code,
        );
        res.status(appError.statusCode).json({
            message: appError.message,
            code: appError.code,
        });
        return;
    }

    const bodyParserErrorType = getBodyParserErrorType(error);
    if (bodyParserErrorType === 'entity.parse.failed' || bodyParserErrorType === 'entity.too.large') {
        const isTooLarge = bodyParserErrorType === 'entity.too.large';
        const code = isTooLarge ? ErrorCode.BODY_TOO_LARGE : ErrorCode.BAD_REQUEST;
        const statusCode = isTooLarge ? StatusCode.PAYLOAD_TOO_LARGE : StatusCode.BAD_REQUEST;
        res.status(statusCode).json({
            message: getErrorMessage(code),
            code,
        });
        return;
    }

    if (isMongooseValidationError(error)) {
        const errors = Object.fromEntries(
            Object.entries(error.errors).map(([field, issue]) => [field, [issue.message]]),
        );
        res.status(StatusCode.BAD_REQUEST).json({
            message: getErrorMessage(ErrorCode.VALIDATION_FAILED),
            code: ErrorCode.VALIDATION_FAILED,
            errors,
        });
        return;
    }

    if (isMongooseCastError(error)) {
        res.status(StatusCode.BAD_REQUEST).json({
            message: getErrorMessage(ErrorCode.INVALID_POST_ID),
            code: ErrorCode.INVALID_POST_ID,
        });
        return;
    }

    if (isDuplicateKeyError(error)) {
        res.status(StatusCode.CONFLICT).json({
            message: getErrorMessage(ErrorCode.ACCOUNT_EXISTS),
            code: ErrorCode.ACCOUNT_EXISTS,
        });
        return;
    }

    const statusCode = error instanceof AppError
        ? error.statusCode
        : StatusCode.INTERNAL_SERVER_ERROR;

    if (statusCode >= StatusCode.INTERNAL_SERVER_ERROR) {
        console.error('Unhandled request error:', {
            method: req.method,
            path: req.originalUrl,
            error,
        });
    }

    res.status(statusCode).json({
        message: error instanceof AppError ? error.message : getErrorMessage(ErrorCode.SERVER_ERROR),
        code: error instanceof AppError ? error.code : ErrorCode.SERVER_ERROR,
        ...(error instanceof AppError && error.errors ? { errors: error.errors } : {}),
    });
}