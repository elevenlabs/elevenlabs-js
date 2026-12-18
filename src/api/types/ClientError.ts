import * as core from '../../core';
import { ClientErrorErrorEvent, clientErrorErrorEvent } from './ClientErrorErrorEvent';
import { ClientErrorType, clientErrorType } from './ClientErrorType';

export interface ClientError {
  errorEvent: ClientErrorErrorEvent;
  type?: ClientErrorType;
}
/**
 * zurg schema for the ClientError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientError: core.serialization.Schema<any, ClientError> = core.serialization.object({
  errorEvent: core.serialization.property(
    'error_event',
    core.serialization.lazy(() => clientErrorErrorEvent),
  ),
  type: core.serialization.lazy(() => clientErrorType).optional(),
});
export const clientErrorResponse = clientError;
export const clientErrorRequest = clientError;
