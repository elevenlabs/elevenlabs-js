import * as core from '../../core';
import { MetricRecord, metricRecord } from './MetricRecord';

export interface ConversationTurnMetrics {
  metrics?: Record<string, MetricRecord>;
  convaiAsrProvider?: string;
  convaiTtsModel?: string;
  convaiTtsCascade?: string;
  voiceId?: string;
  /** Language of the message in this turn. Set on agent turns with generated speech, to the language the agent was speaking in. */
  language?: string;
}
/**
 * zurg schema for the ConversationTurnMetrics model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationTurnMetrics: core.serialization.Schema<any, ConversationTurnMetrics> =
  core.serialization.object({
    metrics: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => metricRecord),
      )
      .optional(),
    convaiAsrProvider: core.serialization.property(
      'convai_asr_provider',
      core.serialization.string().optional(),
    ),
    convaiTtsModel: core.serialization.property(
      'convai_tts_model',
      core.serialization.string().optional(),
    ),
    convaiTtsCascade: core.serialization.property(
      'convai_tts_cascade',
      core.serialization.string().optional(),
    ),
    voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
    language: core.serialization.string().optional(),
  });
export const conversationTurnMetricsResponse = conversationTurnMetrics;
export const conversationTurnMetricsRequest = conversationTurnMetrics;
