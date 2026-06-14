export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

export class AppError extends Error {
  constructor(public statusCode: number, public code: string, message: string, public details?: any) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleApiError(error: any) {
  if (error instanceof AppError) {
    return createError({
      statusCode: error.statusCode,
      statusMessage: error.message,
      data: {
        code: error.code,
        details: error.details
      }
    });
  }
  
  console.error('[Unhandled Error]', error);
  return createError({
    statusCode: 500,
    statusMessage: 'Internal Server Error',
    data: {
      code: 'INTERNAL_ERROR'
    }
  });
}