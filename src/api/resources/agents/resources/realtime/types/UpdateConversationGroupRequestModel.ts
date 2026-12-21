import * as core from '../../../../../../core';

/**
 * Only fields present in the request are applied; `description=None` clears it.
 */
export interface UpdateConversationGroupRequestModel {
  /** Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters. */
  title?: string;
  /** New description of the conversation group. */
  description?: string;
}
/**
 * zurg schema for the UpdateConversationGroupRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateConversationGroupRequestModel: core.serialization.Schema<
  any,
  UpdateConversationGroupRequestModel
> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const updateConversationGroupRequestModelResponse = updateConversationGroupRequestModel;
export const updateConversationGroupRequestModelRequest = updateConversationGroupRequestModel;
