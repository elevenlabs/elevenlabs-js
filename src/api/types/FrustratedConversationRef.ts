import * as core from '../../core';
import {
  FrustratedConversationRefOverallLabel,
  frustratedConversationRefOverallLabel,
} from './FrustratedConversationRefOverallLabel';

export interface FrustratedConversationRef {
  conversationId: string;
  agentId: string;
  startTimeUnixSecs: number;
  overallLabel: FrustratedConversationRefOverallLabel;
  overallSentimentScore: number;
  overallFrustrationScore: number;
}
/**
 * zurg schema for the FrustratedConversationRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const frustratedConversationRef: core.serialization.Schema<any, FrustratedConversationRef> =
  core.serialization.object({
    conversationId: core.serialization.property('conversation_id', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    startTimeUnixSecs: core.serialization.property(
      'start_time_unix_secs',
      core.serialization.number(),
    ),
    overallLabel: core.serialization.property(
      'overall_label',
      core.serialization.lazy(() => frustratedConversationRefOverallLabel),
    ),
    overallSentimentScore: core.serialization.property(
      'overall_sentiment_score',
      core.serialization.number(),
    ),
    overallFrustrationScore: core.serialization.property(
      'overall_frustration_score',
      core.serialization.number(),
    ),
  });
export const frustratedConversationRefResponse = frustratedConversationRef;
export const frustratedConversationRefRequest = frustratedConversationRef;
