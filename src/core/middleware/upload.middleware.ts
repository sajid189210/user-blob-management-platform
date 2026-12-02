import multer, { FileFilterCallback } from 'multer';
import { Request } from 'express';
import 'multer';
import { AppError } from '../errors/app-error';
import StatusCode from '../enums/status-codes';
import { ERROR_MESSAGES, ErrorCode } from '../domain/constants/errorMessages';

const storage = multer.memoryStorage();

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new AppError(
            StatusCode.UNSUPPORTED_MEDIA_TYPE,
            ERROR_MESSAGES[ErrorCode.INVALID_FILE_TYPE],
            ErrorCode.INVALID_FILE_TYPE,
        ));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
