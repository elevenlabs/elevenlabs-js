import * as core from '../../core';
import {
  ClientToolCallClientEventData,
  clientToolCallClientEventData,
} from './ClientToolCallClientEventData';

/**
 * `ClientToolCallClientEvent` as a stream event, because its custom `__init__` can't parse its own JSON.
 */
export interface ClientToolCallEvent {
  clientToolCall: ClientToolCallClientEventData;
}
/**
 * zurg schema for the ClientToolCallEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolCallEvent: core.serialization.Schema<any, ClientToolCallEvent> =
  core.serialization.object({
    clientToolCall: core.serialization.property(
      'client_tool_call',
      core.serialization.lazy(() => clientToolCallClientEventData),
    ),
  });
export const clientToolCallEventResponse = clientToolCallEvent;
export const clientToolCallEventRequest = clientToolCallEvent;
