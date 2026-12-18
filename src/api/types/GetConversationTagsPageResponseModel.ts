import * as core from '../../core';
import {
  ConversationTagResponseModel,
  conversationTagResponseModel,
} from './ConversationTagResponseModel';

export interface GetConversationTagsPageResponseModel {
  conversationTags: ConversationTagResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetConversationTagsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationTagsPageResponseModel: core.serialization.Schema<
  any,
  GetConversationTagsPageResponseModel
> = core.serialization.object({
  conversationTags: core.serialization.property(
    'conversation_tags',
    core.serialization.list(core.serialization.lazy(() => conversationTagResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getConversationTagsPageResponseModelResponse = getConversationTagsPageResponseModel;
export const getConversationTagsPageResponseModelRequest = getConversationTagsPageResponseModel;
