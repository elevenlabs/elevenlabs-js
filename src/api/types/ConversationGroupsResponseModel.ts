import * as core from '../../core';
import {
  ConversationGroupResponseModel,
  conversationGroupResponseModel,
} from './ConversationGroupResponseModel';

export interface ConversationGroupsResponseModel {
  conversationGroups: ConversationGroupResponseModel[];
  /** Cursor to pass to the next request to fetch the following page. */
  nextCursor?: string;
  /** Whether more conversation groups are available beyond this page. */
  hasMore?: boolean;
}
/**
 * zurg schema for the ConversationGroupsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationGroupsResponseModel: core.serialization.Schema<
  any,
  ConversationGroupsResponseModel
> = core.serialization.object({
  conversationGroups: core.serialization.property(
    'conversation_groups',
    core.serialization.list(core.serialization.lazy(() => conversationGroupResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const conversationGroupsResponseModelResponse = conversationGroupsResponseModel;
export const conversationGroupsResponseModelRequest = conversationGroupsResponseModel;
