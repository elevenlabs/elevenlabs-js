import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationTurnMetricsRequest,
  conversationTurnMetricsResponse,
} from '../../api/types/ConversationTurnMetrics';
import type { MetricRecord } from './MetricRecord';

export const ConversationTurnMetrics: core.serialization.Schema<
  ConversationTurnMetrics.Raw,
  ElevenLabs.ConversationTurnMetrics
> = conversationTurnMetricsResponse;

export declare namespace ConversationTurnMetrics {
  export interface Raw {
    metrics?: Record<string, MetricRecord.Raw> | null;
    convai_asr_provider?: string | null;
    convai_tts_model?: string | null;
    convai_tts_cascade?: string | null;
    voice_id?: string | null;
    language?: string | null;
  }
}
