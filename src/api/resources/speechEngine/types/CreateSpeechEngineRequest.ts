import * as core from '../../../../core';
import { SpeechEngineConfig, speechEngineConfig } from '../../../types/SpeechEngineConfig';
import {
  AsrConversationalConfig,
  asrConversationalConfig,
} from '../../../types/AsrConversationalConfig';
import {
  TtsConversationalConfigInput,
  ttsConversationalConfigInput,
} from '../../../types/TtsConversationalConfigInput';
import { BaseTurnConfig, baseTurnConfig } from '../../../types/BaseTurnConfig';
import { VadConfig, vadConfig } from '../../../types/VadConfig';
import {
  ConversationConfigInput,
  conversationConfigInput,
} from '../../../types/ConversationConfigInput';
import { PrivacyConfigInput, privacyConfigInput } from '../../../types/PrivacyConfigInput';
import { AgentCallLimits, agentCallLimits } from '../../../types/AgentCallLimits';
import {
  SpeechEngineAuthConfig,
  speechEngineAuthConfig,
} from '../../../types/SpeechEngineAuthConfig';
import {
  SpeechEngineConversationInitiationClientDataConfig,
  speechEngineConversationInitiationClientDataConfig,
} from '../../../types/SpeechEngineConversationInitiationClientDataConfig';

export interface CreateSpeechEngineRequest {
  /** Name of the speech engine */
  name?: string;
  speechEngine: SpeechEngineConfig;
  asr?: AsrConversationalConfig;
  tts?: TtsConversationalConfigInput;
  turn?: BaseTurnConfig;
  vad?: VadConfig;
  conversation?: ConversationConfigInput;
  privacy?: PrivacyConfigInput;
  callLimits?: AgentCallLimits;
  auth?: SpeechEngineAuthConfig;
  /** Language for the speech engine */
  language?: string;
  /** Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds. */
  cascadeTimeoutSeconds?: number;
  /** Tags for categorization */
  tags?: string[];
  overrides?: SpeechEngineConversationInitiationClientDataConfig;
}
/**
 * zurg schema for the CreateSpeechEngineRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createSpeechEngineRequest: core.serialization.Schema<any, CreateSpeechEngineRequest> =
  core.serialization.object({
    name: core.serialization.string().optional(),
    speechEngine: core.serialization.property(
      'speech_engine',
      core.serialization.lazy(() => speechEngineConfig),
    ),
    asr: core.serialization.lazy(() => asrConversationalConfig).optional(),
    tts: core.serialization.lazy(() => ttsConversationalConfigInput).optional(),
    turn: core.serialization.lazy(() => baseTurnConfig).optional(),
    vad: core.serialization.lazy(() => vadConfig).optional(),
    conversation: core.serialization.lazy(() => conversationConfigInput).optional(),
    privacy: core.serialization.lazy(() => privacyConfigInput).optional(),
    callLimits: core.serialization.property(
      'call_limits',
      core.serialization.lazy(() => agentCallLimits).optional(),
    ),
    auth: core.serialization.lazy(() => speechEngineAuthConfig).optional(),
    language: core.serialization.string().optional(),
    cascadeTimeoutSeconds: core.serialization.property(
      'cascade_timeout_seconds',
      core.serialization.number().optional(),
    ),
    tags: core.serialization.list(core.serialization.string()).optional(),
    overrides: core.serialization
      .lazy(() => speechEngineConversationInitiationClientDataConfig)
      .optional(),
  });
export const createSpeechEngineRequestResponse = createSpeechEngineRequest;
export const createSpeechEngineRequestRequest = createSpeechEngineRequest;
