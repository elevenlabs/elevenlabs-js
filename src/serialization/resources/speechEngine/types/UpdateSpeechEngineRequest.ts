import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  updateSpeechEngineRequestRequest,
  updateSpeechEngineRequestResponse,
} from '../../../../api/resources/speechEngine/types/UpdateSpeechEngineRequest';
import type { AgentCallLimits } from '../../../types/AgentCallLimits';
import type { AsrConversationalConfig } from '../../../types/AsrConversationalConfig';
import type { BaseTurnConfig } from '../../../types/BaseTurnConfig';
import type { ConversationConfigInput } from '../../../types/ConversationConfigInput';
import type { PrivacyConfigInput } from '../../../types/PrivacyConfigInput';
import type { SpeechEngineAuthConfig } from '../../../types/SpeechEngineAuthConfig';
import type { SpeechEngineConfig } from '../../../types/SpeechEngineConfig';
import type { SpeechEngineConversationInitiationClientDataConfig } from '../../../types/SpeechEngineConversationInitiationClientDataConfig';
import type { TtsConversationalConfigInput } from '../../../types/TtsConversationalConfigInput';
import type { VadConfig } from '../../../types/VadConfig';

export const UpdateSpeechEngineRequest: core.serialization.Schema<
  UpdateSpeechEngineRequest.Raw,
  ElevenLabs.speechEngine.UpdateSpeechEngineRequest
> = updateSpeechEngineRequestResponse;

export declare namespace UpdateSpeechEngineRequest {
  export interface Raw {
    name?: string | null;
    speech_engine?: SpeechEngineConfig.Raw | null;
    asr?: AsrConversationalConfig.Raw | null;
    tts?: TtsConversationalConfigInput.Raw | null;
    turn?: BaseTurnConfig.Raw | null;
    vad?: VadConfig.Raw | null;
    conversation?: ConversationConfigInput.Raw | null;
    privacy?: PrivacyConfigInput.Raw | null;
    call_limits?: AgentCallLimits.Raw | null;
    auth?: SpeechEngineAuthConfig.Raw | null;
    language?: string | null;
    cascade_timeout_seconds?: number | null;
    tags?: string[] | null;
    overrides?: SpeechEngineConversationInitiationClientDataConfig.Raw | null;
  }
}
