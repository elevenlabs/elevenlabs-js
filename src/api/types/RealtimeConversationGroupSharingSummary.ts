import * as core from '../../core';
import {
  RealtimeConversationGroupSharingSummaryEveryoneRole,
  realtimeConversationGroupSharingSummaryEveryoneRole,
} from './RealtimeConversationGroupSharingSummaryEveryoneRole';

/**
 * How widely a group is shared, besides its owner and workspace admins (who always have access).
 */
export interface RealtimeConversationGroupSharingSummary {
  /** Distinct people besides the owner with access, whether shared directly or through a workspace group they belong to. */
  peopleCount: number;
  /** Whether every workspace member has access to the group. */
  sharedWithEveryone?: boolean;
  /** The preset role every workspace member has, when shared with everyone. None for a workspace custom role. */
  everyoneRole?: RealtimeConversationGroupSharingSummaryEveryoneRole;
}
/**
 * zurg schema for the RealtimeConversationGroupSharingSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const realtimeConversationGroupSharingSummary: core.serialization.Schema<
  any,
  RealtimeConversationGroupSharingSummary
> = core.serialization.object({
  peopleCount: core.serialization.property('people_count', core.serialization.number()),
  sharedWithEveryone: core.serialization.property(
    'shared_with_everyone',
    core.serialization.boolean().optional(),
  ),
  everyoneRole: core.serialization.property(
    'everyone_role',
    core.serialization.lazy(() => realtimeConversationGroupSharingSummaryEveryoneRole).optional(),
  ),
});
export const realtimeConversationGroupSharingSummaryResponse =
  realtimeConversationGroupSharingSummary;
export const realtimeConversationGroupSharingSummaryRequest =
  realtimeConversationGroupSharingSummary;
