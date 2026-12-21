import { ElevenLabsError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';

export class ConflictError extends ElevenLabsError {
  constructor(body?: unknown, rawResponse?: RawResponse) {
    super({ message: 'ConflictError', statusCode: 409, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ConflictError';
  }
}
