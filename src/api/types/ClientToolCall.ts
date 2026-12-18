import * as core from '../../core';
import {
  ClientToolCallClientToolCall,
  clientToolCallClientToolCall,
} from './ClientToolCallClientToolCall';
import { ClientToolCallType, clientToolCallType } from './ClientToolCallType';

export interface ClientToolCall {
  clientToolCall: ClientToolCallClientToolCall;
  type?: ClientToolCallType;
}
/**
 * zurg schema for the ClientToolCall model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolCall: core.serialization.Schema<any, ClientToolCall> =
  core.serialization.object({
    clientToolCall: core.serialization.property(
      'client_tool_call',
      core.serialization.lazy(() => clientToolCallClientToolCall),
    ),
    type: core.serialization.lazy(() => clientToolCallType).optional(),
  });
export const clientToolCallResponse = clientToolCall;
export const clientToolCallRequest = clientToolCall;
