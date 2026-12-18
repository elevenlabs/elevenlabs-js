import * as core from '../../core';
import { SpeechEngineConfig, speechEngineConfig } from './SpeechEngineConfig';
import { AsrConversationalConfig, asrConversationalConfig } from './AsrConversationalConfig';
import {
  TtsConversationalConfigOutput,
  ttsConversationalConfigOutput,
} from './TtsConversationalConfigOutput';
import { BaseTurnConfig, baseTurnConfig } from './BaseTurnConfig';
import { VadConfig, vadConfig } from './VadConfig';
import { ConversationConfigOutput, conversationConfigOutput } from './ConversationConfigOutput';
import { PrivacyConfigOutput, privacyConfigOutput } from './PrivacyConfigOutput';
import { AgentCallLimits, agentCallLimits } from './AgentCallLimits';
import { SpeechEngineAuthConfig, speechEngineAuthConfig } from './SpeechEngineAuthConfig';
import {
  SpeechEngineUpstreamAuthConfig,
  speechEngineUpstreamAuthConfig,
} from './SpeechEngineUpstreamAuthConfig';
import {
  SpeechEngineConversationInitiationClientDataConfig,
  speechEngineConversationInitiationClientDataConfig,
} from './SpeechEngineConversationInitiationClientDataConfig';
import { AgentMetadataDbModel, agentMetadataDbModel } from './AgentMetadataDbModel';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface SpeechEngineResponse {
  /** The speech engine resource ID */
  speechEngineId: string;
  /** Human-readable name for the speech engine */
  name: string;
  speechEngine: SpeechEngineConfig;
  asr: AsrConversationalConfig;
  tts: TtsConversationalConfigOutput;
  turn: BaseTurnConfig;
  vad: VadConfig;
  conversation: ConversationConfigOutput;
  privacy: PrivacyConfigOutput;
  callLimits: AgentCallLimits;
  auth: SpeechEngineAuthConfig;
  /** Public verification metadata for authenticating inbound Speech Engine connections from ElevenLabs. */
  upstreamAuth?: SpeechEngineUpstreamAuthConfig;
  /** ISO language code used by the speech engine (e.g. 'en') */
  language: string;
  /** Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds. */
  cascadeTimeoutSeconds: number;
  /** Arbitrary tags for categorization and filtering */
  tags: string[];
  overrides: SpeechEngineConversationInitiationClientDataConfig;
  metadata: AgentMetadataDbModel;
  /** The access information of the speech engine for the user */
  accessInfo?: ResourceAccessInfo;
}
/**
 * zurg schema for the SpeechEngineResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineResponse: core.serialization.Schema<any, SpeechEngineResponse> =
  core.serialization.object({
    speechEngineId: core.serialization.property('speech_engine_id', core.serialization.string()),
    name: core.serialization.string(),
    speechEngine: core.serialization.property(
      'speech_engine',
      core.serialization.lazy(() => speechEngineConfig),
    ),
    asr: core.serialization.lazy(() => asrConversationalConfig),
    tts: core.serialization.lazy(() => ttsConversationalConfigOutput),
    turn: core.serialization.lazy(() => baseTurnConfig),
    vad: core.serialization.lazy(() => vadConfig),
    conversation: core.serialization.lazy(() => conversationConfigOutput),
    privacy: core.serialization.lazy(() => privacyConfigOutput),
    callLimits: core.serialization.property(
      'call_limits',
      core.serialization.lazy(() => agentCallLimits),
    ),
    auth: core.serialization.lazy(() => speechEngineAuthConfig),
    upstreamAuth: core.serialization.property(
      'upstream_auth',
      core.serialization.lazy(() => speechEngineUpstreamAuthConfig).optional(),
    ),
    language: core.serialization.string(),
    cascadeTimeoutSeconds: core.serialization.property(
      'cascade_timeout_seconds',
      core.serialization.number(),
    ),
    tags: core.serialization.list(core.serialization.string()),
    overrides: core.serialization.lazy(() => speechEngineConversationInitiationClientDataConfig),
    metadata: core.serialization.lazy(() => agentMetadataDbModel),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo).optional(),
    ),
  });
export const speechEngineResponseResponse = speechEngineResponse;
export const speechEngineResponseRequest = speechEngineResponse;
