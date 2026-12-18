import * as core from '../../core';
import {
  SessionStartedConfigAudioFormat,
  sessionStartedConfigAudioFormat,
} from './SessionStartedConfigAudioFormat';
import {
  SessionStartedConfigTimestampsGranularity,
  sessionStartedConfigTimestampsGranularity,
} from './SessionStartedConfigTimestampsGranularity';
import {
  SessionStartedConfigModelId,
  sessionStartedConfigModelId,
} from './SessionStartedConfigModelId';

export interface SessionStartedConfig {
  sampleRate: number;
  numChannels?: number;
  useMultiChannel?: boolean;
  audioFormat: SessionStartedConfigAudioFormat;
  languageCode?: string;
  secondaryLanguages?: string[];
  timestampsGranularity?: SessionStartedConfigTimestampsGranularity;
  vadCommitStrategy?: boolean;
  vadSilenceThresholdSecs?: number;
  endOfTurnThreshold?: number;
  eagerEndOfTurnThreshold?: number;
  vadThreshold?: number;
  minSpeechDurationMs?: number;
  minSilenceDurationMs?: number;
  maxTokensToRecompute?: number;
  modelId?: SessionStartedConfigModelId;
  disableLogging?: boolean;
  includeTimestamps?: boolean;
  includeLanguageDetection?: boolean;
  filterBackgroundAudio?: boolean;
  keyterms?: string[];
  noVerbatim?: boolean;
  entityDetection?: string[];
  entityRedaction?: string[];
  entityRedactionMode?: string;
  keepaliveIntervalMs?: number;
}
/**
 * zurg schema for the SessionStartedConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sessionStartedConfig: core.serialization.Schema<any, SessionStartedConfig> =
  core.serialization.object({
    sampleRate: core.serialization.property('sample_rate', core.serialization.number()),
    numChannels: core.serialization.property(
      'num_channels',
      core.serialization.number().optional(),
    ),
    useMultiChannel: core.serialization.property(
      'use_multi_channel',
      core.serialization.boolean().optional(),
    ),
    audioFormat: core.serialization.property(
      'audio_format',
      core.serialization.lazy(() => sessionStartedConfigAudioFormat),
    ),
    languageCode: core.serialization.property(
      'language_code',
      core.serialization.string().optional(),
    ),
    secondaryLanguages: core.serialization.property(
      'secondary_languages',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    timestampsGranularity: core.serialization.property(
      'timestamps_granularity',
      core.serialization.lazy(() => sessionStartedConfigTimestampsGranularity).optional(),
    ),
    vadCommitStrategy: core.serialization.property(
      'vad_commit_strategy',
      core.serialization.boolean().optional(),
    ),
    vadSilenceThresholdSecs: core.serialization.property(
      'vad_silence_threshold_secs',
      core.serialization.number().optional(),
    ),
    endOfTurnThreshold: core.serialization.property(
      'end_of_turn_threshold',
      core.serialization.number().optional(),
    ),
    eagerEndOfTurnThreshold: core.serialization.property(
      'eager_end_of_turn_threshold',
      core.serialization.number().optional(),
    ),
    vadThreshold: core.serialization.property(
      'vad_threshold',
      core.serialization.number().optional(),
    ),
    minSpeechDurationMs: core.serialization.property(
      'min_speech_duration_ms',
      core.serialization.number().optional(),
    ),
    minSilenceDurationMs: core.serialization.property(
      'min_silence_duration_ms',
      core.serialization.number().optional(),
    ),
    maxTokensToRecompute: core.serialization.property(
      'max_tokens_to_recompute',
      core.serialization.number().optional(),
    ),
    modelId: core.serialization.property(
      'model_id',
      core.serialization.lazy(() => sessionStartedConfigModelId).optional(),
    ),
    disableLogging: core.serialization.property(
      'disable_logging',
      core.serialization.boolean().optional(),
    ),
    includeTimestamps: core.serialization.property(
      'include_timestamps',
      core.serialization.boolean().optional(),
    ),
    includeLanguageDetection: core.serialization.property(
      'include_language_detection',
      core.serialization.boolean().optional(),
    ),
    filterBackgroundAudio: core.serialization.property(
      'filter_background_audio',
      core.serialization.boolean().optional(),
    ),
    keyterms: core.serialization.list(core.serialization.string()).optional(),
    noVerbatim: core.serialization.property('no_verbatim', core.serialization.boolean().optional()),
    entityDetection: core.serialization.property(
      'entity_detection',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    entityRedaction: core.serialization.property(
      'entity_redaction',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    entityRedactionMode: core.serialization.property(
      'entity_redaction_mode',
      core.serialization.string().optional(),
    ),
    keepaliveIntervalMs: core.serialization.property(
      'keepalive_interval_ms',
      core.serialization.number().optional(),
    ),
  });
export const sessionStartedConfigResponse = sessionStartedConfig;
export const sessionStartedConfigRequest = sessionStartedConfig;
