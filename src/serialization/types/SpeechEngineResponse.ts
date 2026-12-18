import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineResponseRequest,
  speechEngineResponseResponse,
} from '../../api/types/SpeechEngineResponse';
import type { AgentCallLimits } from './AgentCallLimits';
import type { AgentMetadataDbModel } from './AgentMetadataDbModel';
import type { AsrConversationalConfig } from './AsrConversationalConfig';
import type { BaseTurnConfig } from './BaseTurnConfig';
import type { ConversationConfigOutput } from './ConversationConfigOutput';
import type { PrivacyConfigOutput } from './PrivacyConfigOutput';
import type { ResourceAccessInfo } from './ResourceAccessInfo';
import type { SpeechEngineAuthConfig } from './SpeechEngineAuthConfig';
import type { SpeechEngineConfig } from './SpeechEngineConfig';
import type { SpeechEngineConversationInitiationClientDataConfig } from './SpeechEngineConversationInitiationClientDataConfig';
import type { SpeechEngineUpstreamAuthConfig } from './SpeechEngineUpstreamAuthConfig';
import type { TtsConversationalConfigOutput } from './TtsConversationalConfigOutput';
import type { VadConfig } from './VadConfig';

export const SpeechEngineResponse: core.serialization.Schema<
  SpeechEngineResponse.Raw,
  ElevenLabs.SpeechEngineResponse
> = speechEngineResponseResponse;

export declare namespace SpeechEngineResponse {
  export interface Raw {
    speech_engine_id: string;
    name: string;
    speech_engine: SpeechEngineConfig.Raw;
    asr: AsrConversationalConfig.Raw;
    tts: TtsConversationalConfigOutput.Raw;
    turn: BaseTurnConfig.Raw;
    vad: VadConfig.Raw;
    conversation: ConversationConfigOutput.Raw;
    privacy: PrivacyConfigOutput.Raw;
    call_limits: AgentCallLimits.Raw;
    auth: SpeechEngineAuthConfig.Raw;
    upstream_auth?: SpeechEngineUpstreamAuthConfig.Raw | null;
    language: string;
    cascade_timeout_seconds: number;
    tags: string[];
    overrides: SpeechEngineConversationInitiationClientDataConfig.Raw;
    metadata: AgentMetadataDbModel.Raw;
    access_info?: ResourceAccessInfo.Raw | null;
  }
}
