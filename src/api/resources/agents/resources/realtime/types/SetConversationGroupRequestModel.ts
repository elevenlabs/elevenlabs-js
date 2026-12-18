import * as core from '../../../../../../core';

export interface SetConversationGroupRequestModel {
  /** The conversation group to place the conversation in. A conversation belongs to at most one group, so this moves it out of any current group. */
  conversationGroupId: string;
}
/**
 * zurg schema for the SetConversationGroupRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const setConversationGroupRequestModel: core.serialization.Schema<
  any,
  SetConversationGroupRequestModel
> = core.serialization.object({
  conversationGroupId: core.serialization.property(
    'conversation_group_id',
    core.serialization.string(),
  ),
});
export const setConversationGroupRequestModelResponse = setConversationGroupRequestModel;
export const setConversationGroupRequestModelRequest = setConversationGroupRequestModel;
