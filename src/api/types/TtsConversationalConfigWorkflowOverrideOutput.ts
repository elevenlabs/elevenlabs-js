import * as core from '../../core';
import { TtsConversationalModel, ttsConversationalModel } from './TtsConversationalModel';
import { SupportedVoice, supportedVoice } from './SupportedVoice';
import { SuggestedAudioTag, suggestedAudioTag } from './SuggestedAudioTag';
import { TtsOutputFormat, ttsOutputFormat } from './TtsOutputFormat';
import {
  TtsOptimizeStreamingLatency,
  ttsOptimizeStreamingLatency,
} from './TtsOptimizeStreamingLatency';
import { TextNormalisationType, textNormalisationType } from './TextNormalisationType';
import {
  PydanticPronunciationDictionaryVersionLocator,
  pydanticPronunciationDictionaryVersionLocator,
} from './PydanticPronunciationDictionaryVersionLocator';
import { EffectsSpecOutput, effectsSpecOutput } from './EffectsSpecOutput';

export interface TtsConversationalConfigWorkflowOverrideOutput {
  /** The model to use for TTS */
  modelId?: TtsConversationalModel;
  /** The voice ID to use for TTS */
  voiceId?: string;
  /** Additional supported voices for the agent */
  supportedVoices?: SupportedVoice[];
  /** When enabled, applies expressive audio tags prompt. Automatically disabled for non-v3 models. */
  expressiveMode?: boolean;
  /** Suggested audio tags to boost expressive speech (for eleven_v3 and eleven_v3_conversational models). The agent can still use other tags not listed here. */
  suggestedAudioTags?: SuggestedAudioTag[];
  /** The audio format to use for TTS */
  agentOutputAudioFormat?: TtsOutputFormat;
  /** Deprecated: this field is a no-op and is ignored. */
  optimizeStreamingLatency?: TtsOptimizeStreamingLatency;
  /** The stability of generated speech */
  stability?: number;
  /** The speed of generated speech */
  speed?: number;
  /** The similarity boost for generated speech */
  similarityBoost?: number;
  /** The clone strength for generated speech */
  cloneStrength?: number;
  /** The gain in dB for generated speech */
  gainDb?: number;
  /** Method for converting numbers to words before converting text to speech. If set to SYSTEM_PROMPT, the system prompt will be updated to include normalization instructions. If set to ELEVENLABS, the text will be normalized after generation, incurring slight additional latency. */
  textNormalisationType?: TextNormalisationType;
  /** The pronunciation dictionary locators */
  pronunciationDictionaryLocators?: PydanticPronunciationDictionaryVersionLocator[];
  /** Opt-in to SSML phoneme tag handling for V3 models. When enabled, phoneme tags (inline and from pronunciation dictionaries) are parsed into inline IPA before being sent to the model. */
  enablePhonemeTags?: boolean;
  /** Optional TTS effects spec: filter preset, distance (proximity EQ), and environment (convolution reverb). */
  audioEffects?: EffectsSpecOutput;
}
/**
 * zurg schema for the TtsConversationalConfigWorkflowOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ttsConversationalConfigWorkflowOverrideOutput: core.serialization.Schema<
  any,
  TtsConversationalConfigWorkflowOverrideOutput
> = core.serialization.object({
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => ttsConversationalModel).optional(),
  ),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  supportedVoices: core.serialization.property(
    'supported_voices',
    core.serialization.list(core.serialization.lazy(() => supportedVoice)).optional(),
  ),
  expressiveMode: core.serialization.property(
    'expressive_mode',
    core.serialization.boolean().optional(),
  ),
  suggestedAudioTags: core.serialization.property(
    'suggested_audio_tags',
    core.serialization.list(core.serialization.lazy(() => suggestedAudioTag)).optional(),
  ),
  agentOutputAudioFormat: core.serialization.property(
    'agent_output_audio_format',
    core.serialization.lazy(() => ttsOutputFormat).optional(),
  ),
  optimizeStreamingLatency: core.serialization.property(
    'optimize_streaming_latency',
    core.serialization.lazy(() => ttsOptimizeStreamingLatency).optional(),
  ),
  stability: core.serialization.number().optional(),
  speed: core.serialization.number().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.number().optional(),
  ),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.number().optional(),
  ),
  gainDb: core.serialization.property('gain_db', core.serialization.number().optional()),
  textNormalisationType: core.serialization.property(
    'text_normalisation_type',
    core.serialization.lazy(() => textNormalisationType).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(core.serialization.lazy(() => pydanticPronunciationDictionaryVersionLocator))
      .optional(),
  ),
  enablePhonemeTags: core.serialization.property(
    'enable_phoneme_tags',
    core.serialization.boolean().optional(),
  ),
  audioEffects: core.serialization.property(
    'audio_effects',
    core.serialization.lazy(() => effectsSpecOutput).optional(),
  ),
});
export const ttsConversationalConfigWorkflowOverrideOutputResponse =
  ttsConversationalConfigWorkflowOverrideOutput;
export const ttsConversationalConfigWorkflowOverrideOutputRequest =
  ttsConversationalConfigWorkflowOverrideOutput;
