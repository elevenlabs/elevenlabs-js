import * as core from '../../core';
import {
  ConversationUserResponseModel,
  conversationUserResponseModel,
} from './ConversationUserResponseModel';

export interface GetConversationUsersPageResponseModel {
  users: ConversationUserResponseModel[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetConversationUsersPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationUsersPageResponseModel: core.serialization.Schema<
  any,
  GetConversationUsersPageResponseModel
> = core.serialization.object({
  users: core.serialization.list(core.serialization.lazy(() => conversationUserResponseModel)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getConversationUsersPageResponseModelResponse = getConversationUsersPageResponseModel;
export const getConversationUsersPageResponseModelRequest = getConversationUsersPageResponseModel;
