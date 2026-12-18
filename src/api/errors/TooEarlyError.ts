import { ElevenLabsError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';

export class TooEarlyError extends ElevenLabsError {
  constructor(body?: unknown, rawResponse?: RawResponse) {
    super({ message: 'TooEarlyError', statusCode: 425, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'TooEarlyError';
  }
}
