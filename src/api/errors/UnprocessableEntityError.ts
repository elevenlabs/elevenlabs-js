import { ElevenLabsError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { HttpValidationError } from '../types/HttpValidationError';

export class UnprocessableEntityError extends ElevenLabsError {
  public declare readonly body: HttpValidationError;

  constructor(body: HttpValidationError, rawResponse?: RawResponse) {
    super({ message: 'UnprocessableEntityError', statusCode: 422, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'UnprocessableEntityError';
  }
}
