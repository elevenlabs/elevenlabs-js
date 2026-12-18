import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ttsConversationalConfigWorkflowOverrideOutputRequest,
  ttsConversationalConfigWorkflowOverrideOutputResponse,
} from '../../api/types/TtsConversationalConfigWorkflowOverrideOutput';
import type { EffectsSpecOutput } from './EffectsSpecOutput';
import type { PydanticPronunciationDictionaryVersionLocator } from './PydanticPronunciationDictionaryVersionLocator';
import type { SuggestedAudioTag } from './SuggestedAudioTag';
import type { SupportedVoice } from './SupportedVoice';
import type { TextNormalisationType } from './TextNormalisationType';
import type { TtsConversationalModel } from './TtsConversationalModel';
import type { TtsOptimizeStreamingLatency } from './TtsOptimizeStreamingLatency';
import type { TtsOutputFormat } from './TtsOutputFormat';

export const TtsConversationalConfigWorkflowOverrideOutput: core.serialization.Schema<
  TtsConversationalConfigWorkflowOverrideOutput.Raw,
  ElevenLabs.TtsConversationalConfigWorkflowOverrideOutput
> = ttsConversationalConfigWorkflowOverrideOutputResponse;

export declare namespace TtsConversationalConfigWorkflowOverrideOutput {
  export interface Raw {
    model_id?: TtsConversationalModel.Raw | null;
    voice_id?: string | null;
    supported_voices?: SupportedVoice.Raw[] | null;
    expressive_mode?: boolean | null;
    suggested_audio_tags?: SuggestedAudioTag.Raw[] | null;
    agent_output_audio_format?: TtsOutputFormat.Raw | null;
    optimize_streaming_latency?: TtsOptimizeStreamingLatency.Raw | null;
    stability?: number | null;
    speed?: number | null;
    similarity_boost?: number | null;
    clone_strength?: number | null;
    gain_db?: number | null;
    text_normalisation_type?: TextNormalisationType.Raw | null;
    pronunciation_dictionary_locators?: PydanticPronunciationDictionaryVersionLocator.Raw[] | null;
    enable_phoneme_tags?: boolean | null;
    audio_effects?: EffectsSpecOutput.Raw | null;
  }
}
