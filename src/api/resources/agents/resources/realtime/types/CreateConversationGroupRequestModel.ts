import * as core from '../../../../../../core';

export interface CreateConversationGroupRequestModel {
  /** Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters. */
  title: string;
  /** Optional description of the conversation group. */
  description?: string;
}
/**
 * zurg schema for the CreateConversationGroupRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createConversationGroupRequestModel: core.serialization.Schema<
  any,
  CreateConversationGroupRequestModel
> = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const createConversationGroupRequestModelResponse = createConversationGroupRequestModel;
export const createConversationGroupRequestModelRequest = createConversationGroupRequestModel;
