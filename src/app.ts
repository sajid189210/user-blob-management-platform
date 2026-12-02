import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import mongoose from 'mongoose';
import StatusCode from './core/enums/status-codes';
import { ERROR_MESSAGES, ErrorCode } from './core/domain/constants/errorMessages';
import { AppError } from './core/errors/app-error';
import { errorHandler } from './core/middleware/error.middleware';
import { buildAuthContainer } from './core/containers/auth.container';
import { buildPostContainer } from './core/containers/post.container';

const app = express();
app.use(helmet());

const ALLOWED_URLS: string[] = (process.env.ALLOWED_URLS ?? '')
    .split(',')
    .map(url => url.trim());

app.use(cors({
    origin: ALLOWED_URLS,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
}));

app.use(morgan('dev'));
app.use(cookieParser());
app.use(express.json());

app.get('/api/health', (_req, res) => {
    if (mongoose.connection.readyState !== 1) {
        res.status(StatusCode.SERVICE_UNAVAILABLE).json({
            status: 'unavailable',
            database: 'disconnected',
        });
        return;
    }

    res.status(StatusCode.OK).json({
        status: 'ok',
        database: 'connected',
    });
});

const authRouter = buildAuthContainer();
const postRouter = buildPostContainer();

app.use('/api', authRouter);
app.use('/api', postRouter);

app.use((_req, _res, next) => {
    next(new AppError(StatusCode.NOT_FOUND, ERROR_MESSAGES[ErrorCode.NOT_FOUND], ErrorCode.NOT_FOUND));
});

app.use(errorHandler);

export default app;
