import * as core from '../../core';
import {
  GetConversationSummaryResponseModelStatus,
  getConversationSummaryResponseModelStatus,
} from './GetConversationSummaryResponseModelStatus';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import {
  ConversationSummaryMessageModel,
  conversationSummaryMessageModel,
} from './ConversationSummaryMessageModel';

export interface GetConversationSummaryResponseModel {
  conversationId: string;
  agentId: string;
  status: GetConversationSummaryResponseModelStatus;
  /** Short generated title for the conversation. */
  callSummaryTitle?: string;
  /** Generated natural-language summary of the call. */
  transcriptSummary?: string;
  callSuccessful?: EvaluationSuccessResult;
  /** Number of plain chat message turns in the conversation. */
  messageCount: number;
  /** The plain chat messages (role and text only). Included only when message_count does not exceed the requested max_messages; otherwise null and messages_omitted is true. */
  messages?: ConversationSummaryMessageModel[];
  /** True when the chat messages were omitted because the conversation was too long. Fetch the full transcript for the messages. */
  messagesOmitted?: boolean;
  /** Guidance telling the agent how to get the full transcript. */
  note: string;
}
/**
 * zurg schema for the GetConversationSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationSummaryResponseModel: core.serialization.Schema<
  any,
  GetConversationSummaryResponseModel
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  status: core.serialization.lazy(() => getConversationSummaryResponseModelStatus),
  callSummaryTitle: core.serialization.property(
    'call_summary_title',
    core.serialization.string().optional(),
  ),
  transcriptSummary: core.serialization.property(
    'transcript_summary',
    core.serialization.string().optional(),
  ),
  callSuccessful: core.serialization.property(
    'call_successful',
    core.serialization.lazy(() => evaluationSuccessResult).optional(),
  ),
  messageCount: core.serialization.property('message_count', core.serialization.number()),
  messages: core.serialization
    .list(core.serialization.lazy(() => conversationSummaryMessageModel))
    .optional(),
  messagesOmitted: core.serialization.property(
    'messages_omitted',
    core.serialization.boolean().optional(),
  ),
  note: core.serialization.string(),
});
export const getConversationSummaryResponseModelResponse = getConversationSummaryResponseModel;
export const getConversationSummaryResponseModelRequest = getConversationSummaryResponseModel;
