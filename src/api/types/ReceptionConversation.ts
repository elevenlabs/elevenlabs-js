import * as core from '../../core';
import { UsageChannel, usageChannel } from './UsageChannel';
import {
  ReceptionConversationDirection,
  receptionConversationDirection,
} from './ReceptionConversationDirection';
import {
  ReceptionConversationStatus,
  receptionConversationStatus,
} from './ReceptionConversationStatus';
import {
  ReceptionConversationUsage,
  receptionConversationUsage,
} from './ReceptionConversationUsage';
import {
  ReceptionConversationAnalysis,
  receptionConversationAnalysis,
} from './ReceptionConversationAnalysis';

export interface ReceptionConversation {
  conversationId: string;
  workspaceId: string;
  /** The receptionist that took the conversation. */
  agentId: string;
  channel: UsageChannel;
  /** Null off the phone. */
  direction?: ReceptionConversationDirection;
  /** The telephony provider's id for the inbound leg, e.g. the Twilio CallSid; null off the phone. */
  callSid?: string;
  status: ReceptionConversationStatus;
  startTimeUnixSecs: number;
  callDurationSecs: number;
  /** The conversation's usage, in the same shape as the usage API. */
  usage: ReceptionConversationUsage;
  analysis: ReceptionConversationAnalysis;
}
/**
 * zurg schema for the ReceptionConversation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversation: core.serialization.Schema<any, ReceptionConversation> =
  core.serialization.object({
    conversationId: core.serialization.property('conversation_id', core.serialization.string()),
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    channel: core.serialization.lazy(() => usageChannel),
    direction: core.serialization.lazy(() => receptionConversationDirection).optional(),
    callSid: core.serialization.property('call_sid', core.serialization.string().optional()),
    status: core.serialization.lazy(() => receptionConversationStatus),
    startTimeUnixSecs: core.serialization.property(
      'start_time_unix_secs',
      core.serialization.number(),
    ),
    callDurationSecs: core.serialization.property(
      'call_duration_secs',
      core.serialization.number(),
    ),
    usage: core.serialization.lazy(() => receptionConversationUsage),
    analysis: core.serialization.lazy(() => receptionConversationAnalysis),
  });
export const receptionConversationResponse = receptionConversation;
export const receptionConversationRequest = receptionConversation;
