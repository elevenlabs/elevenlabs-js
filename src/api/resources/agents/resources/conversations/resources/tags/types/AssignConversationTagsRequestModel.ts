import * as core from '../../../../../../../../core';

export interface AssignConversationTagsRequestModel {
  /** Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op. */
  tagIds: string[];
}
/**
 * zurg schema for the AssignConversationTagsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assignConversationTagsRequestModel: core.serialization.Schema<
  any,
  AssignConversationTagsRequestModel
> = core.serialization.object({
  tagIds: core.serialization.property(
    'tag_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const assignConversationTagsRequestModelResponse = assignConversationTagsRequestModel;
export const assignConversationTagsRequestModelRequest = assignConversationTagsRequestModel;
