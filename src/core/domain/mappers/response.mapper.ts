import IResponse from "../interface/response.interface"
import { ErrorCode, getErrorMessage } from "../constants/errorMessages";
import { AppError } from "../../errors/app-error";

export const successResponse = (message: string, data: unknown = null): IResponse<unknown> => {
    return {
        data,
        message
    }
}

export const errorResponse = (
    error: unknown,
    code = ErrorCode.SERVER_ERROR,
): { message: string; code: ErrorCode; errors?: Record<string, string[]> } => {
    if (error instanceof AppError) {
        return {
            message: error.message,
            code: error.code,
            ...(error.errors ? { errors: error.errors } : {}),
        };
    }

    return { message: getErrorMessage(code), code };
};
