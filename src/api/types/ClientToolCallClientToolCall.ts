import * as core from '../../core';

export interface ClientToolCallClientToolCall {
  toolName: string;
  toolCallId: string;
  parameters: Record<string, unknown>;
  eventId: number;
  /** Whether the server expects a ClientToolResult response. */
  expectsResponse: boolean;
}
/**
 * zurg schema for the ClientToolCallClientToolCall model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolCallClientToolCall: core.serialization.Schema<
  any,
  ClientToolCallClientToolCall
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  expectsResponse: core.serialization.property('expects_response', core.serialization.boolean()),
});
export const clientToolCallClientToolCallResponse = clientToolCallClientToolCall;
export const clientToolCallClientToolCallRequest = clientToolCallClientToolCall;
