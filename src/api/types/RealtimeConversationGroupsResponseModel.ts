import * as core from '../../core';
import {
  RealtimeConversationGroupResponseModel,
  realtimeConversationGroupResponseModel,
} from './RealtimeConversationGroupResponseModel';

export interface RealtimeConversationGroupsResponseModel {
  conversationGroups: RealtimeConversationGroupResponseModel[];
  /** Cursor to pass to the next request to fetch the following page. */
  nextCursor?: string;
  /** Whether more conversation groups are available beyond this page. */
  hasMore?: boolean;
}
/**
 * zurg schema for the RealtimeConversationGroupsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const realtimeConversationGroupsResponseModel: core.serialization.Schema<
  any,
  RealtimeConversationGroupsResponseModel
> = core.serialization.object({
  conversationGroups: core.serialization.property(
    'conversation_groups',
    core.serialization.list(core.serialization.lazy(() => realtimeConversationGroupResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const realtimeConversationGroupsResponseModelResponse =
  realtimeConversationGroupsResponseModel;
export const realtimeConversationGroupsResponseModelRequest =
  realtimeConversationGroupsResponseModel;
