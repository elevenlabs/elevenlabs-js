import * as core from '../../core';
import { AsrConversationalConfig, asrConversationalConfig } from './AsrConversationalConfig';
import { TurnConfig, turnConfig } from './TurnConfig';
import {
  TtsConversationalConfigOutput,
  ttsConversationalConfigOutput,
} from './TtsConversationalConfigOutput';
import { ConversationConfigOutput, conversationConfigOutput } from './ConversationConfigOutput';
import { VadConfig, vadConfig } from './VadConfig';
import { AgentConfig, agentConfig } from './AgentConfig';
import { LanguagePresetOutput, languagePresetOutput } from './LanguagePresetOutput';

export interface ConversationalConfig {
  asr?: AsrConversationalConfig;
  turn?: TurnConfig;
  tts?: TtsConversationalConfigOutput;
  conversation?: ConversationConfigOutput;
  /** Language presets for conversations */
  languagePresets?: Record<string, LanguagePresetOutput>;
  vad?: VadConfig;
  agent?: AgentConfig;
}
/**
 * zurg schema for the ConversationalConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationalConfig: core.serialization.Schema<any, ConversationalConfig> =
  core.serialization.object({
    asr: core.serialization.lazy(() => asrConversationalConfig).optional(),
    turn: core.serialization.lazy(() => turnConfig).optional(),
    tts: core.serialization.lazy(() => ttsConversationalConfigOutput).optional(),
    conversation: core.serialization.lazy(() => conversationConfigOutput).optional(),
    languagePresets: core.serialization.property(
      'language_presets',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => languagePresetOutput),
        )
        .optional(),
    ),
    vad: core.serialization.lazy(() => vadConfig).optional(),
    agent: core.serialization.lazy(() => agentConfig).optional(),
  });
export const conversationalConfigResponse = conversationalConfig;
export const conversationalConfigRequest = conversationalConfig;
