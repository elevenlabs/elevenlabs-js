import * as core from '../../core';
import {
  DubbingInvalidRequestErrorMessageType,
  dubbingInvalidRequestErrorMessageType,
} from './DubbingInvalidRequestErrorMessageType';

export interface DubbingInvalidRequestError {
  messageType: 'invalid_request';
  error: string;
}
/**
 * zurg schema for the DubbingInvalidRequestError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingInvalidRequestError: core.serialization.Schema<
  any,
  DubbingInvalidRequestError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, DubbingInvalidRequestError>;
export const dubbingInvalidRequestErrorResponse = dubbingInvalidRequestError;
export const dubbingInvalidRequestErrorRequest = dubbingInvalidRequestError;
