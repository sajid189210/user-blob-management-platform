export enum ErrorCode {
    BAD_REQUEST = 'BAD_REQUEST',
    VALIDATION_FAILED = 'VALIDATION_FAILED',
    UNAUTHENTICATED = 'UNAUTHENTICATED',
    FORBIDDEN = 'FORBIDDEN',
    NOT_FOUND = 'NOT_FOUND',
    POST_NOT_FOUND = 'POST_NOT_FOUND',
    USER_NOT_FOUND = 'USER_NOT_FOUND',
    CONFLICT = 'CONFLICT',
    ACCOUNT_EXISTS = 'ACCOUNT_EXISTS',
    INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
    SESSION_EXPIRED = 'SESSION_EXPIRED',
    IMAGE_REQUIRED = 'IMAGE_REQUIRED',
    SEARCH_QUERY_REQUIRED = 'SEARCH_QUERY_REQUIRED',
    INVALID_POST_ID = 'INVALID_POST_ID',
    INVALID_FILE_TYPE = 'INVALID_FILE_TYPE',
    FILE_TOO_LARGE = 'FILE_TOO_LARGE',
    BODY_TOO_LARGE = 'BODY_TOO_LARGE',
    INVALID_UPLOAD = 'INVALID_UPLOAD',
    UPLOAD_FAILED = 'UPLOAD_FAILED',
    SERVER_ERROR = 'SERVER_ERROR',
}

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
    [ErrorCode.BAD_REQUEST]: 'Please check your request and try again.',
    [ErrorCode.VALIDATION_FAILED]: 'Please check the highlighted fields and try again.',
    [ErrorCode.UNAUTHENTICATED]: 'Please sign in to continue.',
    [ErrorCode.FORBIDDEN]: 'You do not have permission to perform this action.',
    [ErrorCode.NOT_FOUND]: 'The requested page was not found.',
    [ErrorCode.POST_NOT_FOUND]: 'This post could not be found.',
    [ErrorCode.USER_NOT_FOUND]: 'Your account could not be found. Please sign in again.',
    [ErrorCode.CONFLICT]: 'This resource already exists.',
    [ErrorCode.ACCOUNT_EXISTS]: 'An account with this email already exists.',
    [ErrorCode.INVALID_CREDENTIALS]: 'The email or password you entered is incorrect.',
    [ErrorCode.SESSION_EXPIRED]: 'Your session has expired. Please sign in again.',
    [ErrorCode.IMAGE_REQUIRED]: 'Choose an image for your post.',
    [ErrorCode.SEARCH_QUERY_REQUIRED]: 'Enter a search term to find posts.',
    [ErrorCode.INVALID_POST_ID]: 'The requested item has an invalid ID.',
    [ErrorCode.INVALID_FILE_TYPE]: 'Choose a JPEG, PNG, WebP, or GIF image.',
    [ErrorCode.FILE_TOO_LARGE]: 'Your image is too large. Choose an image under 5 MB.',
    [ErrorCode.BODY_TOO_LARGE]: 'This request is too large to process.',
    [ErrorCode.INVALID_UPLOAD]: 'The uploaded image could not be processed. Check the file and try again.',
    [ErrorCode.UPLOAD_FAILED]: 'We could not upload your image. Please try again.',
    [ErrorCode.SERVER_ERROR]: 'Something went wrong. Please try again later.',
}

export function getErrorMessage(code: ErrorCode): string {
    switch (code) {
        case ErrorCode.BAD_REQUEST:
            return ERROR_MESSAGES[ErrorCode.BAD_REQUEST];
        case ErrorCode.VALIDATION_FAILED:
            return ERROR_MESSAGES[ErrorCode.VALIDATION_FAILED];
        case ErrorCode.UNAUTHENTICATED:
            return ERROR_MESSAGES[ErrorCode.UNAUTHENTICATED];
        case ErrorCode.FORBIDDEN:
            return ERROR_MESSAGES[ErrorCode.FORBIDDEN];
        case ErrorCode.NOT_FOUND:
            return ERROR_MESSAGES[ErrorCode.NOT_FOUND];
        case ErrorCode.POST_NOT_FOUND:
            return ERROR_MESSAGES[ErrorCode.POST_NOT_FOUND];
        case ErrorCode.USER_NOT_FOUND:
            return ERROR_MESSAGES[ErrorCode.USER_NOT_FOUND];
        case ErrorCode.CONFLICT:
            return ERROR_MESSAGES[ErrorCode.CONFLICT];
        case ErrorCode.ACCOUNT_EXISTS:
            return ERROR_MESSAGES[ErrorCode.ACCOUNT_EXISTS];
        case ErrorCode.INVALID_CREDENTIALS:
            return ERROR_MESSAGES[ErrorCode.INVALID_CREDENTIALS];
        case ErrorCode.SESSION_EXPIRED:
            return ERROR_MESSAGES[ErrorCode.SESSION_EXPIRED];
        case ErrorCode.IMAGE_REQUIRED:
            return ERROR_MESSAGES[ErrorCode.IMAGE_REQUIRED];
        case ErrorCode.SEARCH_QUERY_REQUIRED:
            return ERROR_MESSAGES[ErrorCode.SEARCH_QUERY_REQUIRED];
        case ErrorCode.INVALID_POST_ID:
            return ERROR_MESSAGES[ErrorCode.INVALID_POST_ID];
        case ErrorCode.INVALID_FILE_TYPE:
            return ERROR_MESSAGES[ErrorCode.INVALID_FILE_TYPE];
        case ErrorCode.FILE_TOO_LARGE:
            return ERROR_MESSAGES[ErrorCode.FILE_TOO_LARGE];
        case ErrorCode.BODY_TOO_LARGE:
            return ERROR_MESSAGES[ErrorCode.BODY_TOO_LARGE];
        case ErrorCode.INVALID_UPLOAD:
            return ERROR_MESSAGES[ErrorCode.INVALID_UPLOAD];
        case ErrorCode.UPLOAD_FAILED:
            return ERROR_MESSAGES[ErrorCode.UPLOAD_FAILED];
        case ErrorCode.SERVER_ERROR:
            return ERROR_MESSAGES[ErrorCode.SERVER_ERROR];
    }
}