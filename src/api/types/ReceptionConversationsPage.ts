import * as core from '../../core';
import { ReceptionConversation, receptionConversation } from './ReceptionConversation';

export interface ReceptionConversationsPage {
  conversations: ReceptionConversation[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the ReceptionConversationsPage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationsPage: core.serialization.Schema<
  any,
  ReceptionConversationsPage
> = core.serialization.object({
  conversations: core.serialization.list(core.serialization.lazy(() => receptionConversation)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const receptionConversationsPageResponse = receptionConversationsPage;
export const receptionConversationsPageRequest = receptionConversationsPage;
