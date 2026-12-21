import * as core from '../../core';

/**
 * Which `campaign__` dynamic variables follow-up calls get.
 */
export interface FollowupContextPolicy {
  /** Pass the call type as `campaign__call_type`. */
  callType?: boolean;
  /** Pass the last conversation's ID as `campaign__previous_conversation_id`. */
  previousConversationId?: boolean;
  /** Pass the last conversation's summary as `campaign__previous_summary`. */
  previousSummary?: boolean;
  /** Pass the last conversation's transcript as `campaign__previous_transcript`. */
  previousTranscript?: boolean;
}
/**
 * zurg schema for the FollowupContextPolicy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const followupContextPolicy: core.serialization.Schema<any, FollowupContextPolicy> =
  core.serialization.object({
    callType: core.serialization.property('call_type', core.serialization.boolean().optional()),
    previousConversationId: core.serialization.property(
      'previous_conversation_id',
      core.serialization.boolean().optional(),
    ),
    previousSummary: core.serialization.property(
      'previous_summary',
      core.serialization.boolean().optional(),
    ),
    previousTranscript: core.serialization.property(
      'previous_transcript',
      core.serialization.boolean().optional(),
    ),
  });
export const followupContextPolicyResponse = followupContextPolicy;
export const followupContextPolicyRequest = followupContextPolicy;
