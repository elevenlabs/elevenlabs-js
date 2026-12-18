import * as core from '../../core';

export interface ConversationProgress {
  /** Calls due to be placed that haven't started. */
  scheduled: number;
  /** Scheduled calls by call type. Missing keys mean none. */
  scheduledByType: Record<string, number>;
  /** WhatsApp calls waiting on the contact to grant call permission. */
  awaitingPermission: number;
  /** Calls under way. */
  inProgress: number;
  /** Ended calls whose analysis the campaign is waiting on. */
  awaitingAnalysis: number;
}
/**
 * zurg schema for the ConversationProgress model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationProgress: core.serialization.Schema<any, ConversationProgress> =
  core.serialization.object({
    scheduled: core.serialization.number(),
    scheduledByType: core.serialization.property(
      'scheduled_by_type',
      core.serialization.record(core.serialization.string(), core.serialization.number()),
    ),
    awaitingPermission: core.serialization.property(
      'awaiting_permission',
      core.serialization.number(),
    ),
    inProgress: core.serialization.property('in_progress', core.serialization.number()),
    awaitingAnalysis: core.serialization.property('awaiting_analysis', core.serialization.number()),
  });
export const conversationProgressResponse = conversationProgress;
export const conversationProgressRequest = conversationProgress;
