import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';
import {
  ReceptionConversationDetailDirection,
  receptionConversationDetailDirection,
} from './ReceptionConversationDetailDirection';
import {
  ReceptionConversationDetailStatus,
  receptionConversationDetailStatus,
} from './ReceptionConversationDetailStatus';
import {
  ReceptionConversationUsage,
  receptionConversationUsage,
} from './ReceptionConversationUsage';
import {
  ReceptionConversationAnalysis,
  receptionConversationAnalysis,
} from './ReceptionConversationAnalysis';
import { ReceptionTranscriptTurn, receptionTranscriptTurn } from './ReceptionTranscriptTurn';
import {
  ReceptionConversationCallerMessage,
  receptionConversationCallerMessage,
} from './ReceptionConversationCallerMessage';
import {
  ReceptionConversationKnowledgeGap,
  receptionConversationKnowledgeGap,
} from './ReceptionConversationKnowledgeGap';

export interface ReceptionConversationDetail {
  conversationId: string;
  workspaceId: string;
  /** The receptionist that took the conversation. */
  agentId: string;
  channel: UsageChannel;
  /** Null off the phone. */
  direction?: ReceptionConversationDetailDirection;
  /** The telephony provider's id for the inbound leg, e.g. the Twilio CallSid; null off the phone. */
  callSid?: string;
  status: ReceptionConversationDetailStatus;
  startTimeUnixSecs: number;
  callDurationSecs: number;
  /** The conversation's usage, in the same shape as the usage API. */
  usage: ReceptionConversationUsage;
  analysis: ReceptionConversationAnalysis;
  recordingAvailable: boolean;
  transcript: ReceptionTranscriptTurn[];
  /** Messages the caller left on the conversation. */
  messages: ReceptionConversationCallerMessage[];
  /** Questions the receptionist could not answer on the conversation. */
  knowledgeGaps: ReceptionConversationKnowledgeGap[];
}
/**
 * zurg schema for the ReceptionConversationDetail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationDetail: core.serialization.Schema<
  any,
  ReceptionConversationDetail
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  channel: core.serialization.lazy(() => usageChannel),
  direction: core.serialization.lazy(() => receptionConversationDetailDirection).optional(),
  callSid: core.serialization.property('call_sid', core.serialization.string().optional()),
  status: core.serialization.lazy(() => receptionConversationDetailStatus),
  startTimeUnixSecs: core.serialization.property(
    'start_time_unix_secs',
    core.serialization.number(),
  ),
  callDurationSecs: core.serialization.property('call_duration_secs', core.serialization.number()),
  usage: core.serialization.lazy(() => receptionConversationUsage),
  analysis: core.serialization.lazy(() => receptionConversationAnalysis),
  recordingAvailable: core.serialization.property(
    'recording_available',
    core.serialization.boolean(),
  ),
  transcript: core.serialization.list(core.serialization.lazy(() => receptionTranscriptTurn)),
  messages: core.serialization.list(
    core.serialization.lazy(() => receptionConversationCallerMessage),
  ),
  knowledgeGaps: core.serialization.property(
    'knowledge_gaps',
    core.serialization.list(core.serialization.lazy(() => receptionConversationKnowledgeGap)),
  ),
});
export const receptionConversationDetailResponse = receptionConversationDetail;
export const receptionConversationDetailRequest = receptionConversationDetail;
