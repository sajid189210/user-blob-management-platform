import { ErrorCode } from '../domain/constants/errorMessages';

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: ErrorCode;
    public readonly errors?: Record<string, string[]>;

    constructor(
        statusCode: number,
        message: string,
        code: ErrorCode = ErrorCode.BAD_REQUEST,
        errors?: Record<string, string[]>,
        options?: ErrorOptions,
    ) {
        super(message, options);
        this.statusCode = statusCode;
        this.code = code;
        this.errors = errors;
        this.name = 'AppError';
    }
}
