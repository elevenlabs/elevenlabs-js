import * as core from '../../core';

export interface StopConversationTurnRequest {
  /** The turn to stop. If you omit it, the endpoint stops the latest turn of the conversation. Send it so that a late stop cannot stop a newer turn. */
  turnId?: string;
}
/**
 * zurg schema for the StopConversationTurnRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const stopConversationTurnRequest: core.serialization.Schema<
  any,
  StopConversationTurnRequest
> = core.serialization.object({
  turnId: core.serialization.property('turn_id', core.serialization.string().optional()),
});
export const stopConversationTurnRequestResponse = stopConversationTurnRequest;
export const stopConversationTurnRequestRequest = stopConversationTurnRequest;
