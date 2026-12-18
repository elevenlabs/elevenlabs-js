import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sessionStartedConfigRequest,
  sessionStartedConfigResponse,
} from '../../api/types/SessionStartedConfig';
import type { SessionStartedConfigAudioFormat } from './SessionStartedConfigAudioFormat';
import type { SessionStartedConfigModelId } from './SessionStartedConfigModelId';
import type { SessionStartedConfigTimestampsGranularity } from './SessionStartedConfigTimestampsGranularity';

export const SessionStartedConfig: core.serialization.Schema<
  SessionStartedConfig.Raw,
  ElevenLabs.SessionStartedConfig
> = sessionStartedConfigResponse;

export declare namespace SessionStartedConfig {
  export interface Raw {
    sample_rate: number;
    num_channels?: number | null;
    use_multi_channel?: boolean | null;
    audio_format: SessionStartedConfigAudioFormat.Raw;
    language_code: string | null;
    secondary_languages?: string[] | null;
    timestamps_granularity?: SessionStartedConfigTimestampsGranularity.Raw | null;
    vad_commit_strategy?: boolean | null;
    vad_silence_threshold_secs?: number | null;
    end_of_turn_threshold?: number | null;
    eager_end_of_turn_threshold?: number | null;
    vad_threshold?: number | null;
    min_speech_duration_ms?: number | null;
    min_silence_duration_ms?: number | null;
    max_tokens_to_recompute?: number | null;
    model_id?: SessionStartedConfigModelId.Raw | null;
    disable_logging?: boolean | null;
    include_timestamps?: boolean | null;
    include_language_detection?: boolean | null;
    filter_background_audio?: boolean | null;
    keyterms?: string[] | null;
    no_verbatim?: boolean | null;
    entity_detection?: string[] | null;
    entity_redaction?: string[] | null;
    entity_redaction_mode?: string | null;
    keepalive_interval_ms?: number | null;
  }
}
