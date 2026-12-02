import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from '../errors/app-error';
import StatusCode from '../enums/status-codes';
import { ERROR_MESSAGES, ErrorCode } from '../domain/constants/errorMessages';

type ValidationSource = 'body' | 'query' | 'params';

export const validate = (schema: ZodSchema, source: ValidationSource = 'body') => {
    return (req: Request, res: Response, next: NextFunction): void => {
        let data: unknown;

        if (source === 'body') {
            data = req.body;
        } else if (source === 'query') {
            data = req.query;
        } else {
            data = req.params;
        }

        const result = schema.safeParse(data);
        if (!result.success) {
            const groupedErrors = new Map<string, string[]>();
            for (const issue of result.error.issues) {
                const field = issue.path.length ? issue.path.join('.') : 'request';
                const messages = groupedErrors.get(field) ?? [];
                messages.push(issue.message);
                groupedErrors.set(field, messages);
            }
            const errors = Object.fromEntries(groupedErrors);
            next(new AppError(
                StatusCode.BAD_REQUEST,
                ERROR_MESSAGES[ErrorCode.VALIDATION_FAILED],
                ErrorCode.VALIDATION_FAILED,
                errors,
            ));
            return;
        }

        if (source === 'body') {
            req.body = result.data;
        } else if (source === 'query') {
            (req as unknown as { query: unknown }).query = result.data;
        } else {
            (req as unknown as { params: unknown }).params = result.data;
        }

        next();
    };
};
