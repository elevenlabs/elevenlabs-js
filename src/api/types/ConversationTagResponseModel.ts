import * as core from '../../core';

export interface ConversationTagResponseModel {
  tagId: string;
  workspaceId: string;
  ownerUserId: string;
  title: string;
  description?: string;
  createdAtUnixSecs: number;
}
/**
 * zurg schema for the ConversationTagResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationTagResponseModel: core.serialization.Schema<
  any,
  ConversationTagResponseModel
> = core.serialization.object({
  tagId: core.serialization.property('tag_id', core.serialization.string()),
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  ownerUserId: core.serialization.property('owner_user_id', core.serialization.string()),
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
});
export const conversationTagResponseModelResponse = conversationTagResponseModel;
export const conversationTagResponseModelRequest = conversationTagResponseModel;
