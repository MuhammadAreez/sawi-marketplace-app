import axios from 'axios';

export type ApiErrorCode =
  | 'network'
  | 'timeout'
  | 'unauthorized'
  | 'server'
  | 'client'
  | 'unknown';

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  readonly details?: unknown;

  constructor(
    message: string,
    code: ApiErrorCode,
    status?: number,
    details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

const GENERIC_MESSAGE = 'Something went wrong. Please try again.';

const messageFromBody = (data: unknown): string | undefined => {
  if (!data || typeof data !== 'object') return undefined;
  const message = (data as { message?: unknown }).message;
  if (typeof message === 'string') return message;
  if (Array.isArray(message) && typeof message[0] === 'string') {
    return message[0];
  }
  return undefined;
};

const codeForStatus = (status: number): ApiErrorCode => {
  if (status === 401) return 'unauthorized';
  if (status >= 500) return 'server';
  return 'client';
};

export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new ApiError(
        'The request timed out. Check your connection and try again.',
        'timeout',
      );
    }
    if (!error.response) {
      return new ApiError(
        'No internet connection. Check your network and try again.',
        'network',
      );
    }
    const { status, data } = error.response;
    return new ApiError(
      messageFromBody(data) ?? GENERIC_MESSAGE,
      codeForStatus(status),
      status,
      data,
    );
  }

  if (error instanceof Error) {
    return new ApiError(error.message || GENERIC_MESSAGE, 'unknown');
  }
  return new ApiError(GENERIC_MESSAGE, 'unknown');
};
