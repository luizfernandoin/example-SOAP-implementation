// import { Request, Response, NextFunction } from 'express';


// class HttpError extends Error {
//     public statusCode: number;
//     public originalError?: Error;

//     constructor(message: string, statusCode: number, originalError?: Error) {
//         super(message);
//         this.statusCode = statusCode;
//         this.originalError = originalError;
//     }
// }

// const errorMiddleware = (
//     err: HttpError, 
//     request: Request, 
//     response: Response, 
//     next: NextFunction
// ) => {
//     response.status(err.statusCode || 500).json({
//         error: err.message || 'Erro interno do servidor!',
//     });

//     next();
// };

// export { HttpError, errorMiddleware };