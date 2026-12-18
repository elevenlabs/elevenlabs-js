import * as core from '../../../../../../core';

export interface CreateRealtimeConversationGroupRequestModel {
  /** Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters. */
  title: string;
  /** Optional description of the conversation group. */
  description?: string;
}
/**
 * zurg schema for the CreateRealtimeConversationGroupRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createRealtimeConversationGroupRequestModel: core.serialization.Schema<
  any,
  CreateRealtimeConversationGroupRequestModel
> = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const createRealtimeConversationGroupRequestModelResponse =
  createRealtimeConversationGroupRequestModel;
export const createRealtimeConversationGroupRequestModelRequest =
  createRealtimeConversationGroupRequestModel;
