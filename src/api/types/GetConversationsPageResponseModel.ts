import * as core from '../../core';
import {
  ConversationSummaryResponseModel,
  conversationSummaryResponseModel,
} from './ConversationSummaryResponseModel';

export interface GetConversationsPageResponseModel {
  conversations: ConversationSummaryResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetConversationsPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationsPageResponseModel: core.serialization.Schema<
  any,
  GetConversationsPageResponseModel
> = core.serialization.object({
  conversations: core.serialization.list(
    core.serialization.lazy(() => conversationSummaryResponseModel),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getConversationsPageResponseModelResponse = getConversationsPageResponseModel;
export const getConversationsPageResponseModelRequest = getConversationsPageResponseModel;
