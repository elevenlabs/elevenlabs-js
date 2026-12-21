import * as core from '../../core';

export interface ClientErrorErrorEvent {
  code: number;
  errorName: string;
  message?: string;
}
/**
 * zurg schema for the ClientErrorErrorEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientErrorErrorEvent: core.serialization.Schema<any, ClientErrorErrorEvent> =
  core.serialization.object({
    code: core.serialization.number(),
    errorName: core.serialization.property('error_name', core.serialization.string()),
    message: core.serialization.string().optional(),
  });
export const clientErrorErrorEventResponse = clientErrorErrorEvent;
export const clientErrorErrorEventRequest = clientErrorErrorEvent;
