import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineAuthConfigRequest,
  speechEngineAuthConfigResponse,
} from '../../api/types/SpeechEngineAuthConfig';

export const SpeechEngineAuthConfig: core.serialization.Schema<
  SpeechEngineAuthConfig.Raw,
  ElevenLabs.SpeechEngineAuthConfig
> = speechEngineAuthConfigResponse;

export declare namespace SpeechEngineAuthConfig {
  export interface Raw {
    enable_auth?: boolean | null;
  }
}
